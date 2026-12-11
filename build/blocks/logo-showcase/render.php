<?php
/**
 * Rendu serveur — Logo Showcase.
 *
 * Bandeau : animation CSS pure (piste dupliquée, masquée aux lecteurs d'écran).
 * Pause au survol / focus et bouton pause (WCAG 2.2.2). Sans JS ou avec
 * « réduire les animations » : pas de défilement, liste défilable à la main.
 *
 * @package MissingBlocks
 *
 * @var array    $attributes Attributs du bloc.
 * @var string   $content    Non utilisé.
 * @var WP_Block $block      Instance du bloc.
 */

defined( 'ABSPATH' ) || exit;

// Textes par défaut traduisibles (seulement si l'attribut n'a jamais été défini).
$attributes += array( // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedVariableFound -- $attributes est fourni par WordPress au rendu du bloc.
	'label' => __( 'Trusted by', 'judela-content-blocks' ),
);

$missing_blocks_logos = array_values(
	array_filter(
		(array) ( $attributes['logos'] ?? array() ),
		static function ( $logo ) {
			return is_array( $logo ) && ( ! empty( $logo['id'] ) || ! empty( $logo['url'] ) );
		}
	)
);
if ( ! $missing_blocks_logos ) {
	return;
}

$missing_blocks_marquee = 'grid' !== ( $attributes['layout'] ?? 'marquee' );
$missing_blocks_height  = max( 16, min( 160, (int) ( $attributes['logoHeight'] ?? 40 ) ) );
$missing_blocks_gap     = max( 0, min( 200, (int) ( $attributes['gap'] ?? 56 ) ) );
$missing_blocks_cols    = max( 2, min( 8, (int) ( $attributes['columns'] ?? 5 ) ) );
$missing_blocks_speed   = max( 5, min( 200, (int) ( $attributes['speed'] ?? 30 ) ) );
$missing_blocks_target  = ! empty( $attributes['newTab'] ) ? ' target="_blank" rel="noopener noreferrer"' : '';

/**
 * Un logo (lien facultatif). $decorative : copie de la piste (masquée, non focalisable).
 */
$missing_blocks_item = static function ( $logo, $decorative ) use ( $missing_blocks_target ) {
	$alt = (string) ( $logo['alt'] ?? '' );
	$img = '';
	if ( ! empty( $logo['id'] ) ) {
		$img = wp_get_attachment_image(
			(int) $logo['id'],
			'medium',
			false,
			array(
				'class'    => 'mb-logos__img',
				'alt'      => $decorative ? '' : $alt,
				'loading'  => 'lazy',
				'decoding' => 'async',
			)
		);
	}
	if ( ! $img && ! empty( $logo['url'] ) ) {
		$img = sprintf( '<img class="mb-logos__img" src="%1$s" alt="%2$s" loading="lazy" decoding="async" />', esc_url( $logo['url'] ), esc_attr( $decorative ? '' : $alt ) );
	}
	if ( ! $img ) {
		return '';
	}
	if ( ! empty( $logo['link'] ) ) {
		$img = sprintf(
			'<a class="mb-logos__link" href="%1$s"%2$s%3$s>%4$s</a>',
			esc_url( $logo['link'] ),
			$missing_blocks_target,
			$decorative ? ' tabindex="-1"' : '',
			$img
		);
	}
	return '<li class="mb-logos__item">' . $img . '</li>';
};

$missing_blocks_list = '';
$missing_blocks_copy = '';
foreach ( $missing_blocks_logos as $missing_blocks_logo ) {
	$missing_blocks_list .= $missing_blocks_item( $missing_blocks_logo, false );
	$missing_blocks_copy .= $missing_blocks_item( $missing_blocks_logo, true );
}

$missing_blocks_classes = array(
	'mb-logos',
	'mb-logos--' . ( $missing_blocks_marquee ? 'marquee' : 'grid' ),
	! empty( $attributes['grayscale'] ) ? 'is-grayscale' : '',
	! empty( $attributes['tiles'] ) ? 'has-tiles' : '',
	$missing_blocks_marquee && ! empty( $attributes['pauseOnHover'] ) ? 'pause-on-hover' : '',
	$missing_blocks_marquee && ! empty( $attributes['fadeEdges'] ) ? 'has-fade' : '',
	$missing_blocks_marquee && 'right' === ( $attributes['direction'] ?? '' ) ? 'is-reverse' : '',
);

$missing_blocks_extra = array(
	'class' => implode( ' ', array_filter( $missing_blocks_classes ) ),
	'style' => sprintf( '--mb-logo-h:%1$dpx;--mb-logo-gap:%2$dpx;--mb-cols:%3$d;--mb-speed:%4$ds;', $missing_blocks_height, $missing_blocks_gap, $missing_blocks_cols, $missing_blocks_speed ),
);

$missing_blocks_label = trim( (string) ( $attributes['label'] ?? '' ) );
$missing_blocks_title = '' !== $missing_blocks_label ? '<p class="mb-logos__label">' . esc_html( $missing_blocks_label ) . '</p>' : '';

if ( ! $missing_blocks_marquee ) {
	echo wp_kses(
		sprintf(
			'<div %1$s>%2$s<ul class="mb-logos__grid" role="list">%3$s</ul></div>',
			get_block_wrapper_attributes( $missing_blocks_extra ),
			$missing_blocks_title,
			$missing_blocks_list
		),
		missing_blocks_allowed_html()
	);
	return;
}

wp_interactivity_state(
	'missing-blocks/logos',
	array(
		'pausedAttr' => static function () {
			$ctx = wp_interactivity_get_context();
			return empty( $ctx['paused'] ) ? 'false' : 'true';
		},
	)
);

$missing_blocks_extra['data-wp-interactive']      = 'missing-blocks/logos';
$missing_blocks_extra['data-wp-context']          = wp_json_encode( array( 'paused' => false ) );
$missing_blocks_extra['data-wp-class--is-paused'] = 'context.paused';

$missing_blocks_button = sprintf(
	'<button type="button" class="mb-logos__pause" aria-pressed="false" data-wp-on--click="actions.toggle" data-wp-bind--aria-pressed="state.pausedAttr"><span class="mb-visually-hidden">%1$s</span><svg class="mb-logos__icon-pause" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg><svg class="mb-logos__icon-play" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></button>',
	esc_html__( 'Pause the logo scrolling', 'judela-content-blocks' )
);

echo wp_kses(
	sprintf(
		'<div %1$s>%2$s<div class="mb-logos__viewport"><ul class="mb-logos__track" role="list">%3$s</ul><ul class="mb-logos__track mb-logos__track--copy" aria-hidden="true">%4$s</ul></div>%5$s</div>',
		get_block_wrapper_attributes( $missing_blocks_extra ),
		$missing_blocks_title,
		$missing_blocks_list,
		$missing_blocks_copy,
		$missing_blocks_button
	),
	missing_blocks_allowed_html()
);
