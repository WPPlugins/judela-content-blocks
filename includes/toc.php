<?php
/**
 * Sommaire : lecture des titres du contenu et ancres automatiques.
 *
 * Le bloc Sommaire lit les blocs « Titre » du contenu (côté serveur, sans JS).
 * Les titres sans ancre reçoivent un id calculé à partir de leur texte, avec le
 * même algorithme des deux côtés : les liens du sommaire pointent toujours juste.
 *
 * @package MissingBlocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Texte brut normalisé d'un fragment HTML.
 *
 * @param string $html HTML.
 * @return string
 */
function missing_blocks_toc_text( $html ) {
	$text = html_entity_decode( wp_strip_all_tags( (string) $html ), ENT_QUOTES | ENT_HTML5, 'UTF-8' );
	return trim( preg_replace( '/\s+/u', ' ', $text ) );
}

/**
 * Titres d'un contenu, dans l'ordre : niveau, texte, ancre.
 *
 * @param int $post_id Contenu.
 * @return array<int, array{level:int, text:string, id:string, auto:bool}>
 */
function missing_blocks_toc_headings( $post_id ) {
	static $cache = array();
	$post_id      = (int) $post_id;
	if ( isset( $cache[ $post_id ] ) ) {
		return $cache[ $post_id ];
	}
	$post = get_post( $post_id );
	if ( ! $post ) {
		return array();
	}

	$found = array();
	$walk  = static function ( array $blocks ) use ( &$walk, &$found ) {
		foreach ( $blocks as $b ) {
			if ( 'core/heading' === $b['blockName'] ) {
				$html = (string) $b['innerHTML'];
				$id   = (string) ( $b['attrs']['anchor'] ?? '' );
				if ( '' === $id && preg_match( '/<h[1-6][^>]*\sid="([^"]+)"/i', $html, $m ) ) {
					$id = $m[1];
				}
				$level = (int) ( $b['attrs']['level'] ?? 2 );
				if ( preg_match( '/<h([1-6])/i', $html, $m ) ) {
					$level = (int) $m[1];
				}
				$text = missing_blocks_toc_text( $html );
				if ( '' !== $text ) {
					$found[] = array(
						'level' => $level,
						'text'  => $text,
						'id'    => $id,
						'auto'  => '' === $id,
					);
				}
			}
			if ( ! empty( $b['innerBlocks'] ) ) {
				$walk( $b['innerBlocks'] );
			}
		}
	};
	$walk( parse_blocks( $post->post_content ) );

	// Ancres automatiques uniques (les ancres déjà posées sont réservées).
	$used = array_filter( wp_list_pluck( $found, 'id' ) );
	foreach ( $found as &$h ) {
		if ( ! $h['auto'] ) {
			continue;
		}
		$base = sanitize_title( $h['text'] );
		$base = '' !== $base ? $base : 'section';
		$slug = $base;
		$n    = 2;
		while ( in_array( $slug, $used, true ) ) {
			$slug = $base . '-' . $n;
			++$n;
		}
		$used[]  = $slug;
		$h['id'] = $slug;
	}
	unset( $h );

	$cache[ $post_id ] = $found;
	return $found;
}

add_filter( 'render_block_core/heading', 'missing_blocks_toc_anchor', 10, 2 );

/**
 * Ajoute l'ancre calculée aux titres sans id, sur les contenus qui ont un sommaire.
 *
 * @param string $content Rendu du titre.
 * @param array  $block   Bloc.
 * @return string
 */
function missing_blocks_toc_anchor( $content, $block ) {
	if ( is_admin() || ! empty( $block['attrs']['anchor'] ) || preg_match( '/^\s*<h[1-6][^>]*\sid=/i', $content ) ) {
		return $content;
	}
	$post_id = (int) get_the_ID();
	if ( ! $post_id || ! has_block( 'missing-blocks/table-of-contents', $post_id ) ) {
		return $content;
	}

	// Chaque entrée n'est utilisée qu'une fois : deux titres identiques gardent des ancres distinctes.
	static $taken      = array();
	$taken[ $post_id ] = $taken[ $post_id ] ?? array();

	$text = missing_blocks_toc_text( $content );
	foreach ( missing_blocks_toc_headings( $post_id ) as $i => $h ) {
		if ( $h['auto'] && $h['text'] === $text && empty( $taken[ $post_id ][ $i ] ) ) {
			$taken[ $post_id ][ $i ] = true;
			return preg_replace( '/^(\s*<h[1-6])/i', '$1 id="' . esc_attr( $h['id'] ) . '"', $content, 1 );
		}
	}
	return $content;
}
