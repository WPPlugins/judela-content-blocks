<?php
/**
 * Plugin Name:       Judela Content Blocks
 * Plugin URI:        https://missingblocks.net
 * Description:       Lightweight blocks for the block editor: table of contents, testimonials, stats counter, lite video, icon list, countdown, callout, CTA banner, interactive cards, before / after slider, searchable FAQ, client logos… Native and accessible.
 * Version:           0.5.0
 * Requires at least: 6.6
 * Requires PHP:      7.4
 * Author:            Judela RAHARISON
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       judela-content-blocks
 *
 * @package MissingBlocks
 */

defined( 'ABSPATH' ) || exit;

define( 'MISSING_BLOCKS_VERSION', '0.5.0' );
define( 'MISSING_BLOCKS_FILE', __FILE__ );
define( 'MISSING_BLOCKS_DIR', plugin_dir_path( __FILE__ ) );
define( 'MISSING_BLOCKS_URL', plugin_dir_url( __FILE__ ) );

require MISSING_BLOCKS_DIR . 'includes/kses.php';
require MISSING_BLOCKS_DIR . 'includes/icons.php';
require MISSING_BLOCKS_DIR . 'includes/request.php';
require MISSING_BLOCKS_DIR . 'includes/settings.php';
require MISSING_BLOCKS_DIR . 'includes/toc.php';
require MISSING_BLOCKS_DIR . 'includes/faq.php';
require MISSING_BLOCKS_DIR . 'includes/video.php';

// Traductions : chargées automatiquement par WordPress depuis wp-content/languages/plugins
// (paquets de langue de translate.wordpress.org), sans load_plugin_textdomain().

/**
 * Dossiers contenant des blocs compilés (un sous-dossier par bloc).
 *
 * @return string[] Chemins absolus, sans barre finale.
 */
function missing_blocks_block_dirs() {
	/**
	 * Dossiers contenant des blocs compilés (un sous-dossier par bloc).
	 * Les extensions (ex. Missing Blocks Pro) y ajoutent le leur.
	 *
	 * @param string[] $dirs Chemins absolus.
	 */
	return array_map( 'untrailingslashit', (array) apply_filters( 'missing_blocks_block_dirs', array( MISSING_BLOCKS_DIR . 'build/blocks' ) ) );
}

/**
 * Métadonnées de tous les blocs compilés, lues une fois par requête.
 *
 * Source : build/blocks-manifest.php (généré par `npm run build`, mis en cache
 * par OPcache), à défaut les fichiers block.json.
 *
 * @return array<string, array{dir:string, meta:array}> slug => dossier + block.json.
 */
function missing_blocks_blocks() {
	static $cache = null;
	static $key   = null;

	$dirs = missing_blocks_block_dirs();
	if ( null !== $cache && $key === $dirs ) {
		return $cache;
	}

	$blocks = array();
	foreach ( $dirs as $base ) {
		$manifest = dirname( $base ) . '/blocks-manifest.php';
		$list     = is_readable( $manifest ) ? require $manifest : null;
		if ( is_array( $list ) ) {
			foreach ( $list as $slug => $meta ) {
				if ( is_dir( $base . '/' . $slug ) ) {
					$blocks[ $slug ] = array(
						'dir'  => $base . '/' . $slug,
						'meta' => (array) $meta,
					);
				}
			}
			continue;
		}
		foreach ( (array) glob( $base . '/*/block.json' ) as $file ) {
			$blocks[ basename( dirname( $file ) ) ] = array(
				'dir'  => dirname( $file ),
				'meta' => (array) wp_json_file_decode( $file, array( 'associative' => true ) ),
			);
		}
	}

	$cache = $blocks;
	$key   = $dirs;
	return $blocks;
}

/**
 * Contenu du block.json d'un bloc compilé.
 *
 * @param string $dir Dossier du bloc.
 * @return array
 */
function missing_blocks_block_meta( $dir ) {
	$slug   = basename( untrailingslashit( $dir ) );
	$blocks = missing_blocks_blocks();
	if ( isset( $blocks[ $slug ] ) ) {
		return $blocks[ $slug ]['meta'];
	}
	return (array) wp_json_file_decode( trailingslashit( $dir ) . 'block.json', array( 'associative' => true ) );
}

/**
 * Blocs compilés (dossier build/blocks/*).
 *
 * @param bool $top_level_only Exclure les blocs enfants (ex. une offre dans un tableau de tarifs).
 * @return array<string, string> slug => chemin du dossier.
 */
function missing_blocks_available( $top_level_only = true ) {
	$out = array();
	foreach ( missing_blocks_blocks() as $slug => $block ) {
		if ( $top_level_only && ! empty( $block['meta']['parent'][0] ) ) {
			continue;
		}
		$out[ $slug ] = $block['dir'];
	}
	return $out;
}

/**
 * Missing Blocks Pro est-il actif ?
 *
 * @return bool
 */
function missing_blocks_has_pro() {
	return (bool) apply_filters( 'missing_blocks_has_pro', false );
}

/**
 * Slug du bloc parent déclaré dans block.json, ou null.
 *
 * @param string $dir Dossier du bloc.
 * @return string|null
 */
function missing_blocks_parent_slug( $dir ) {
	$meta = missing_blocks_block_meta( $dir );
	if ( empty( $meta['parent'][0] ) ) {
		return null;
	}
	$parts = explode( '/', $meta['parent'][0] );
	return sanitize_key( end( $parts ) );
}

add_action( 'init', 'missing_blocks_register' );

/**
 * Enregistre la feuille commune puis les blocs, sauf ceux désactivés
 * dans Réglages > Missing Blocks (un enfant suit son parent).
 */
function missing_blocks_register() {
	wp_register_style( 'missing-blocks-common', MISSING_BLOCKS_URL . 'assets/css/common.css', array(), MISSING_BLOCKS_VERSION );
	// Moins de 1 Ko : WordPress l'écrit directement dans la page (une requête bloquante en moins).
	wp_style_add_data( 'missing-blocks-common', 'path', MISSING_BLOCKS_DIR . 'assets/css/common.css' );

	// WordPress 6.7+ : register_block_type() lit les métadonnées dans le manifeste
	// au lieu d'ouvrir chaque block.json.
	if ( function_exists( 'wp_register_block_metadata_collection' ) ) {
		foreach ( missing_blocks_block_dirs() as $base ) {
			$manifest = dirname( $base ) . '/blocks-manifest.php';
			if ( is_readable( $manifest ) ) {
				wp_register_block_metadata_collection( $base, $manifest );
			}
		}
	}

	$disabled = missing_blocks_disabled();
	foreach ( missing_blocks_blocks() as $slug => $block ) {
		$dir    = $block['dir'];
		$meta   = $block['meta'];
		$parent = missing_blocks_parent_slug( $dir );
		if ( in_array( $slug, $disabled, true ) || ( $parent && in_array( $parent, $disabled, true ) ) ) {
			continue;
		}
		$type = register_block_type( $dir );

		// Traductions JS de l'éditeur : dossier languages de l'extension qui fournit le bloc
		// (ex. Missing Blocks Pro) s'il existe, sinon wp-content/languages/plugins
		// (paquets de translate.wordpress.org), où WordPress cherche toujours en dernier.
		// WP_Block_Type ne conserve pas le textdomain : on le lit dans block.json.
		if ( $type instanceof WP_Block_Type && ! empty( $meta['textdomain'] ) ) {
			$languages = dirname( $dir, 3 ) . '/languages';
			foreach ( $type->editor_script_handles as $handle ) {
				wp_set_script_translations( $handle, $meta['textdomain'], is_dir( $languages ) ? $languages : '' );
			}
		}
	}
}

add_filter( 'block_categories_all', 'missing_blocks_category', 10, 1 );

/**
 * Catégorie « Missing Blocks » en tête de l'outil d'insertion.
 *
 * @param array[] $categories Catégories existantes.
 * @return array[]
 */
function missing_blocks_category( $categories ) {
	array_unshift(
		$categories,
		array(
			'slug'  => 'missing-blocks',
			'title' => __( 'Judela Content Blocks', 'judela-content-blocks' ),
			'icon'  => null,
		)
	);
	return $categories;
}
