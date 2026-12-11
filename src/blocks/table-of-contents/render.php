<?php
/**
 * Rendu serveur — Sommaire.
 *
 * Listes imbriquées <ol> dans un <nav>. Repli natif <details> (sans JS).
 * Le script optionnel ne fait que surligner la section en cours de lecture.
 *
 * @package MissingBlocks
 *
 * @var array    $attributes Attributs du bloc.
 * @var string   $content    Non utilisé.
 * @var WP_Block $block      Instance du bloc.
 */

defined( 'ABSPATH' ) || exit;

$attributes += array( // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedVariableFound -- $attributes est fourni par WordPress au rendu du bloc.
	'title' => __( 'Contents', 'judela-content-blocks' ),
);

$missing_blocks_post_id = (int) ( $block->context['postId'] ?? get_the_ID() );
$missing_blocks_levels  = array_map( 'intval', (array) ( $attributes['levels'] ?? array( 2, 3 ) ) );
$missing_blocks_levels  = $missing_blocks_levels ? $missing_blocks_levels : array( 2, 3 );

$missing_blocks_items = array_values(
	array_filter(
		missing_blocks_toc_headings( $missing_blocks_post_id ),
		static function ( $h ) use ( $missing_blocks_levels ) {
			return in_array( $h['level'], $missing_blocks_levels, true );
		}
	)
);
if ( ! $missing_blocks_items ) {
	return;
}

// Listes imbriquées : on ouvre / ferme des <ol> selon la profondeur relative.
$missing_blocks_min   = min( wp_list_pluck( $missing_blocks_items, 'level' ) );
$missing_blocks_html  = '<ol class="mb-toc__list">';
$missing_blocks_depth = 0;
foreach ( $missing_blocks_items as $missing_blocks_i => $missing_blocks_h ) {
	// Un niveau de plus au maximum (H2 puis H4 = un seul retrait), jamais de <ol> vide.
	$missing_blocks_d = $missing_blocks_i > 0 ? min( max( 0, $missing_blocks_h['level'] - $missing_blocks_min ), $missing_blocks_depth + 1 ) : 0;
	if ( $missing_blocks_i > 0 ) {
		if ( $missing_blocks_d > $missing_blocks_depth ) {
			$missing_blocks_html .= str_repeat( '<ol class="mb-toc__list">', $missing_blocks_d - $missing_blocks_depth );
		} else {
			$missing_blocks_html .= '</li>' . str_repeat( '</ol></li>', $missing_blocks_depth - $missing_blocks_d );
		}
	}
	$missing_blocks_depth = $missing_blocks_i > 0 ? $missing_blocks_d : 0;
	$missing_blocks_html .= sprintf( '<li class="mb-toc__item"><a class="mb-toc__link" href="#%1$s">%2$s</a>', esc_attr( $missing_blocks_h['id'] ), esc_html( $missing_blocks_h['text'] ) );
}
$missing_blocks_html .= '</li>' . str_repeat( '</ol></li>', $missing_blocks_depth ) . '</ol>';

$missing_blocks_title = trim( (string) $attributes['title'] );
$missing_blocks_label = '' !== $missing_blocks_title ? $missing_blocks_title : __( 'Contents', 'judela-content-blocks' );
$missing_blocks_chev  = '<svg class="mb-toc__chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$missing_blocks_head  = '<span class="mb-toc__title">' . esc_html( $missing_blocks_label ) . '</span><span class="mb-toc__count">' . esc_html( (string) count( $missing_blocks_items ) ) . '</span>';

$missing_blocks_extra = array(
	'class'      => implode(
		' ',
		array_filter(
			array(
				'mb-toc',
				'mb-accent--' . sanitize_html_class( $attributes['accent'] ?? 'royal' ),
				! empty( $attributes['numbered'] ) ? 'is-numbered' : '',
				! empty( $attributes['sticky'] ) ? 'is-sticky' : '',
			)
		)
	),
	'aria-label' => $missing_blocks_label,
);
if ( ! empty( $attributes['scrollSpy'] ) ) {
	$missing_blocks_extra['data-mb-spy'] = '1';
}

if ( ! empty( $attributes['collapsible'] ) ) {
	$missing_blocks_body = sprintf(
		'<details class="mb-toc__details"%1$s><summary class="mb-toc__head">%2$s%3$s</summary>%4$s</details>',
		! empty( $attributes['startOpen'] ) ? ' open' : '',
		$missing_blocks_head,
		$missing_blocks_chev,
		$missing_blocks_html
	);
} else {
	$missing_blocks_body = '<div class="mb-toc__head">' . $missing_blocks_head . '</div>' . $missing_blocks_html;
}

echo wp_kses(
	sprintf(
		'<nav %1$s>%2$s</nav>',
		get_block_wrapper_attributes( $missing_blocks_extra ),
		$missing_blocks_body
	),
	missing_blocks_allowed_html()
);
