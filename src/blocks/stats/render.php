<?php
/**
 * Rendu serveur — Chiffres clés.
 *
 * Le chiffre final est écrit dans le HTML (lisible sans JS, indexé par Google).
 * Le script optionnel l'anime de 0 à sa valeur à l'arrivée à l'écran ; les
 * lecteurs d'écran lisent toujours la valeur finale (texte masqué dédié).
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
		static function ( $s ) {
			return is_array( $s ) && '' !== trim( (string) ( $s['value'] ?? '' ) );
		}
	)
);
if ( ! $missing_blocks_items ) {
	return;
}

$missing_blocks_animate = ! empty( $attributes['animate'] );
$missing_blocks_list    = '';
foreach ( $missing_blocks_items as $missing_blocks_s ) {
	$missing_blocks_value  = trim( wp_strip_all_tags( (string) $missing_blocks_s['value'] ) );
	$missing_blocks_prefix = wp_strip_all_tags( (string) ( $missing_blocks_s['prefix'] ?? '' ) );
	$missing_blocks_suffix = wp_strip_all_tags( (string) ( $missing_blocks_s['suffix'] ?? '' ) );
	$missing_blocks_label  = wp_kses(
		(string) ( $missing_blocks_s['label'] ?? '' ),
		array(
			'strong' => array(),
			'em'     => array(),
			'br'     => array(),
		)
	);
	$missing_blocks_icon   = missing_blocks_icon( $missing_blocks_s['icon'] ?? '' );

	// Seules les valeurs numériques (1 200, 98,5, 4.9) sont animées.
	$missing_blocks_num = '<span class="mb-stats__num">' . esc_html( $missing_blocks_value ) . '</span>';
	if ( $missing_blocks_animate && preg_match( '/^\d[\d\s\x{00A0}\x{202F}.,]*$/u', $missing_blocks_value ) ) {
		$missing_blocks_num = '<span class="mb-stats__num" data-mb-count="' . esc_attr( $missing_blocks_value ) . '">' . esc_html( $missing_blocks_value ) . '</span>';
	}

	$missing_blocks_list .= '<li class="mb-stats__item">'
		. ( $missing_blocks_icon ? '<span class="mb-stats__icon">' . $missing_blocks_icon . '</span>' : '' )
		. '<p class="mb-stats__value"><span aria-hidden="true">'
		. ( '' !== $missing_blocks_prefix ? '<span class="mb-stats__affix">' . esc_html( $missing_blocks_prefix ) . '</span>' : '' )
		. $missing_blocks_num
		. ( '' !== $missing_blocks_suffix ? '<span class="mb-stats__affix">' . esc_html( $missing_blocks_suffix ) . '</span>' : '' )
		. '</span><span class="mb-visually-hidden">' . esc_html( $missing_blocks_prefix . $missing_blocks_value . $missing_blocks_suffix ) . '</span></p>'
		. ( '' !== trim( wp_strip_all_tags( $missing_blocks_label ) ) ? '<p class="mb-stats__label">' . $missing_blocks_label . '</p>' : '' )
		. '</li>';
}

$missing_blocks_extra = array(
	'class' => implode(
		' ',
		array_filter(
			array(
				'mb-stats',
				'mb-stats--' . sanitize_html_class( $attributes['variant'] ?? 'plain' ),
				'mb-accent--' . sanitize_html_class( $attributes['accent'] ?? 'royal' ),
				'left' === ( $attributes['textAlign'] ?? 'center' ) ? 'is-left' : '',
				! empty( $attributes['gradientNumbers'] ) ? 'has-gradient-numbers' : '',
			)
		)
	),
	'style' => '--mb-cols:' . max( 1, min( 6, (int) ( $attributes['columns'] ?? 4 ) ) ) . ';',
);

echo wp_kses(
	sprintf(
		'<div %1$s><ul class="mb-stats__list" role="list">%2$s</ul></div>',
		get_block_wrapper_attributes( $missing_blocks_extra ),
		$missing_blocks_list
	),
	missing_blocks_allowed_html()
);
