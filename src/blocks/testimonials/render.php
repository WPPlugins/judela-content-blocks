<?php
/**
 * Rendu serveur — Avis clients.
 *
 * Grille : 0 JS. Carrousel : défilement natif (scroll-snap) utilisable sans JS
 * au doigt, à la molette et au clavier ; le script ajoute seulement les flèches.
 * Pas de données structurées « Review » : Google n'affiche pas d'étoiles pour
 * les avis qu'une entreprise publie sur elle-même.
 *
 * @package MissingBlocks
 *
 * @var array    $attributes Attributs du bloc.
 * @var string   $content    Non utilisé.
 * @var WP_Block $block      Instance du bloc.
 */

defined( 'ABSPATH' ) || exit;

$missing_blocks_items = array_values(
	array_filter(
		(array) ( $attributes['items'] ?? array() ),
		static function ( $t ) {
			return is_array( $t ) && ( '' !== trim( wp_strip_all_tags( (string) ( $t['quote'] ?? '' ) ) ) || '' !== trim( (string) ( $t['name'] ?? '' ) ) );
		}
	)
);
if ( ! $missing_blocks_items ) {
	return;
}

$missing_blocks_carousel = 'carousel' === ( $attributes['layout'] ?? 'grid' );
$missing_blocks_cols     = max( 1, min( 4, (int) ( $attributes['columns'] ?? 3 ) ) );
$missing_blocks_rating   = ! empty( $attributes['showRating'] );

/** Étoiles (image accessible : « Note : 4 sur 5 »). */
$missing_blocks_stars = static function ( $rating ) {
	$rating = max( 0, min( 5, (int) $rating ) );
	if ( ! $rating ) {
		return '';
	}
	$star = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>';
	$out  = '';
	for ( $i = 1; $i <= 5; $i++ ) {
		$out .= '<span class="mb-testi__star' . ( $i <= $rating ? ' is-on' : '' ) . '">' . $star . '</span>';
	}
	/* translators: %d: note de 1 à 5. */
	return '<p class="mb-testi__rating" role="img" aria-label="' . esc_attr( sprintf( __( 'Rating: %d out of 5', 'judela-content-blocks' ), $rating ) ) . '">' . $out . '</p>';
};

/** Initiales (au plus 2 lettres). */
$missing_blocks_initials = static function ( $name ) {
	$parts = preg_split( '/[\s\-]+/u', trim( (string) $name ), -1, PREG_SPLIT_NO_EMPTY );
	$ini   = '';
	foreach ( array_slice( $parts, 0, 2 ) as $p ) {
		$ini .= mb_strtoupper( mb_substr( $p, 0, 1 ) );
	}
	return $ini;
};

$missing_blocks_list = '';
foreach ( $missing_blocks_items as $missing_blocks_t ) {
	$missing_blocks_name   = trim( wp_strip_all_tags( (string) ( $missing_blocks_t['name'] ?? '' ) ) );
	$missing_blocks_role   = trim( wp_strip_all_tags( (string) ( $missing_blocks_t['role'] ?? '' ) ) );
	$missing_blocks_quote  = wp_kses(
		(string) ( $missing_blocks_t['quote'] ?? '' ),
		array(
			'strong' => array(),
			'em'     => array(),
			'br'     => array(),
			'a'      => array( 'href' => true ),
		)
	);
	$missing_blocks_avatar = '';
	if ( ! empty( $missing_blocks_t['avatarId'] ) ) {
		$missing_blocks_avatar = wp_get_attachment_image(
			(int) $missing_blocks_t['avatarId'],
			'thumbnail',
			false,
			array(
				'class'    => 'mb-testi__avatar',
				'alt'      => '',
				'loading'  => 'lazy',
				'decoding' => 'async',
			)
		);
	}
	if ( ! $missing_blocks_avatar && '' !== $missing_blocks_name ) {
		$missing_blocks_avatar = '<span class="mb-testi__avatar mb-testi__avatar--initials" aria-hidden="true">' . esc_html( $missing_blocks_initials( $missing_blocks_name ) ) . '</span>';
	}

	$missing_blocks_list .= '<li class="mb-testi__item"><figure class="mb-testi__card"><div class="mb-testi__body">'
		. ( $missing_blocks_rating ? $missing_blocks_stars( $missing_blocks_t['rating'] ?? 5 ) : '' )
		. ( '' !== trim( wp_strip_all_tags( $missing_blocks_quote ) ) ? '<blockquote class="mb-testi__quote"><p>' . $missing_blocks_quote . '</p></blockquote>' : '' )
		. '</div><figcaption class="mb-testi__author">' . $missing_blocks_avatar . '<span class="mb-testi__who">'
		. ( '' !== $missing_blocks_name ? '<cite class="mb-testi__name">' . esc_html( $missing_blocks_name ) . '</cite>' : '' )
		. ( '' !== $missing_blocks_role ? '<span class="mb-testi__role">' . esc_html( $missing_blocks_role ) . '</span>' : '' )
		. '</span></figcaption></figure></li>';
}

$missing_blocks_extra = array(
	'class' => implode(
		' ',
		array_filter(
			array(
				'mb-testi',
				'mb-testi--' . ( $missing_blocks_carousel ? 'carousel' : 'grid' ),
				'mb-testi--' . sanitize_html_class( $attributes['variant'] ?? 'card' ),
				'mb-accent--' . sanitize_html_class( $attributes['accent'] ?? 'royal' ),
				! empty( $attributes['showQuoteMark'] ) ? 'has-quote-mark' : '',
			)
		)
	),
	'style' => '--mb-cols:' . $missing_blocks_cols . ';',
);

if ( ! $missing_blocks_carousel ) {
	echo wp_kses(
		sprintf(
			'<div %1$s><ul class="mb-testi__list" role="list">%2$s</ul></div>',
			get_block_wrapper_attributes( $missing_blocks_extra ),
			$missing_blocks_list
		),
		missing_blocks_allowed_html()
	);
	return;
}

$missing_blocks_arrow = static function ( $dir ) {
	$path = 'prev' === $dir ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6';
	return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' . $path . '" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
};

echo wp_kses(
	sprintf(
		'<div %1$s><div class="mb-testi__viewport" role="region" aria-label="%2$s" tabindex="0"><ul class="mb-testi__list" role="list">%3$s</ul></div><div class="mb-testi__nav" hidden><button type="button" class="mb-testi__btn" data-dir="-1" aria-label="%4$s">%5$s</button><button type="button" class="mb-testi__btn" data-dir="1" aria-label="%6$s">%7$s</button></div></div>',
		get_block_wrapper_attributes( $missing_blocks_extra ),
		esc_attr__( 'Customer reviews', 'judela-content-blocks' ),
		$missing_blocks_list,
		esc_attr__( 'Previous reviews', 'judela-content-blocks' ),
		$missing_blocks_arrow( 'prev' ),
		esc_attr__( 'Next reviews', 'judela-content-blocks' ),
		$missing_blocks_arrow( 'next' )
	),
	missing_blocks_allowed_html()
);
