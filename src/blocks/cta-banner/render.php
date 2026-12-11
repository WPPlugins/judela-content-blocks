<?php
/**
 * Rendu serveur — Bannière d'appel à l'action (aucun JavaScript).
 *
 * Les boutons sont des blocs natifs (core/buttons) : $content.
 *
 * @package MissingBlocks
 *
 * @var array    $attributes Attributs du bloc.
 * @var string   $content    Boutons (blocs internes).
 * @var WP_Block $block      Instance du bloc.
 */

defined( 'ABSPATH' ) || exit;

$missing_blocks_has_title   = '' !== trim( wp_strip_all_tags( (string) ( $attributes['title'] ?? '' ) ) );
$missing_blocks_has_text    = '' !== trim( wp_strip_all_tags( (string) ( $attributes['text'] ?? '' ) ) );
$missing_blocks_has_buttons = '' !== trim( wp_strip_all_tags( $content ) );
if ( ! $missing_blocks_has_title && ! $missing_blocks_has_text && ! $missing_blocks_has_buttons ) {
	return;
}

$missing_blocks_layout  = in_array( $attributes['layout'] ?? '', array( 'center', 'split', 'media' ), true ) ? $attributes['layout'] : 'center';
$missing_blocks_variant = in_array( $attributes['variant'] ?? '', array( 'gradient', 'dark', 'soft', 'light' ), true ) ? $attributes['variant'] : 'gradient';
$missing_blocks_tag     = in_array( $attributes['titleTag'] ?? '', array( 'h2', 'h3', 'p' ), true ) ? $attributes['titleTag'] : 'h2';
$missing_blocks_inline  = array(
	'strong' => array(),
	'em'     => array(),
	'br'     => array(),
	'mark'   => array(
		'class' => true,
		'style' => true,
	),
	'a'      => array(
		'href'   => true,
		'target' => true,
		'rel'    => true,
	),
);

/* Image (mise en page « avec image » uniquement). */
$missing_blocks_media = '';
if ( 'media' === $missing_blocks_layout ) {
	if ( ! empty( $attributes['mediaId'] ) ) {
		$missing_blocks_media = wp_get_attachment_image(
			(int) $attributes['mediaId'],
			'large',
			false,
			array(
				'class'   => 'mb-cta__img',
				'alt'     => (string) ( $attributes['mediaAlt'] ?? '' ),
				'loading' => 'lazy',
				'sizes'   => '(max-width: 781px) 100vw, 560px',
			)
		);
	}
	if ( ! $missing_blocks_media && ! empty( $attributes['mediaUrl'] ) ) {
		$missing_blocks_media = sprintf(
			'<img class="mb-cta__img" src="%1$s" alt="%2$s" loading="lazy" decoding="async" />',
			esc_url( $attributes['mediaUrl'] ),
			esc_attr( $attributes['mediaAlt'] ?? '' )
		);
	}
}

$missing_blocks_body  = '';
$missing_blocks_body .= '' !== trim( wp_strip_all_tags( (string) ( $attributes['kicker'] ?? '' ) ) ) ? '<p class="mb-cta__kicker">' . wp_kses( $attributes['kicker'], $missing_blocks_inline ) . '</p>' : '';
$missing_blocks_body .= $missing_blocks_has_title ? sprintf( '<%1$s class="mb-cta__title">%2$s</%1$s>', $missing_blocks_tag, wp_kses( $attributes['title'], $missing_blocks_inline ) ) : '';
$missing_blocks_body .= $missing_blocks_has_text ? '<p class="mb-cta__text">' . wp_kses( $attributes['text'], $missing_blocks_inline ) . '</p>' : '';

$missing_blocks_actions  = $missing_blocks_has_buttons ? $content : '';
$missing_blocks_actions .= '' !== trim( wp_strip_all_tags( (string) ( $attributes['note'] ?? '' ) ) ) ? '<p class="mb-cta__note">' . wp_kses( $attributes['note'], $missing_blocks_inline ) . '</p>' : '';

$missing_blocks_wrapper = get_block_wrapper_attributes(
	array(
		'class' => implode(
			' ',
			array_filter(
				array(
					'mb-cta',
					'mb-cta--' . $missing_blocks_layout,
					'mb-cta--' . $missing_blocks_variant,
					'mb-accent--' . sanitize_html_class( $attributes['accent'] ?? 'royal' ),
					$missing_blocks_media && 'left' === ( $attributes['mediaPosition'] ?? 'right' ) ? 'is-media-left' : '',
					$missing_blocks_media ? 'has-media' : '',
					! isset( $attributes['decor'] ) || $attributes['decor'] ? 'has-decor' : '',
				)
			)
		),
	)
);

echo wp_kses(
	sprintf(
		'<div %1$s>%2$s<div class="mb-cta__main"><div class="mb-cta__body">%3$s</div>%4$s</div></div>',
		$missing_blocks_wrapper,
		$missing_blocks_media ? '<div class="mb-cta__media">' . $missing_blocks_media . '</div>' : '',
		$missing_blocks_body,
		'' !== $missing_blocks_actions ? '<div class="mb-cta__actions">' . $missing_blocks_actions . '</div>' : ''
	),
	missing_blocks_allowed_html()
);
