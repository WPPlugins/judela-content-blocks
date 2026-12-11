<?php
/**
 * Rendu serveur — Encadré (aucun JavaScript).
 *
 * Un <div role="note"> : le type n'est pas transmis que par la couleur ou
 * l'icône (décorative) ; le titre, visible ou masqué, le nomme toujours.
 *
 * @package MissingBlocks
 *
 * @var array    $attributes Attributs du bloc.
 * @var string   $content    Contenu (blocs internes).
 * @var WP_Block $block      Instance du bloc.
 */

defined( 'ABSPATH' ) || exit;

if ( '' === trim( wp_strip_all_tags( $content, true ) ) && false === strpos( $content, '<img' ) ) {
	return;
}

$missing_blocks_types = array(
	'info'    => array( __( 'Info', 'judela-content-blocks' ), 'info' ),
	'tip'     => array( __( 'Tip', 'judela-content-blocks' ), 'bulb' ),
	'success' => array( __( 'Success', 'judela-content-blocks' ), 'success' ),
	'warning' => array( __( 'Warning', 'judela-content-blocks' ), 'alert' ),
	'danger'  => array( __( 'Important', 'judela-content-blocks' ), 'danger' ),
	'note'    => array( __( 'Note', 'judela-content-blocks' ), 'pencil' ),
);

$missing_blocks_type    = isset( $missing_blocks_types[ $attributes['type'] ?? '' ] ) ? $attributes['type'] : 'info';
$missing_blocks_variant = in_array( $attributes['variant'] ?? '', array( 'soft', 'outline', 'solid', 'minimal' ), true ) ? $attributes['variant'] : 'soft';
$missing_blocks_label   = $missing_blocks_types[ $missing_blocks_type ][0];

// Titre : texte saisi, sinon le nom du type. Masqué : il reste lu par les lecteurs d'écran.
$missing_blocks_title_html = trim( (string) ( $attributes['title'] ?? '' ) );
$missing_blocks_title_html = '' !== trim( wp_strip_all_tags( $missing_blocks_title_html ) ) ? $missing_blocks_title_html : esc_html( $missing_blocks_label );
$missing_blocks_show_title = ! isset( $attributes['showTitle'] ) || $attributes['showTitle'];
$missing_blocks_title_id   = wp_unique_id( 'mb-callout-' );

$missing_blocks_icon = '';
if ( ! isset( $attributes['showIcon'] ) || $attributes['showIcon'] ) {
	$missing_blocks_icon = missing_blocks_icon( ! empty( $attributes['icon'] ) ? $attributes['icon'] : $missing_blocks_types[ $missing_blocks_type ][1] );
}

$missing_blocks_wrapper = get_block_wrapper_attributes(
	array(
		'class'           => implode(
			' ',
			array_filter(
				array(
					'mb-callout',
					'mb-callout--' . $missing_blocks_type,
					'mb-callout--' . $missing_blocks_variant,
					'mb-accent--' . sanitize_html_class( $attributes['accent'] ?? 'royal' ),
					$missing_blocks_icon ? 'has-icon' : '',
				)
			)
		),
		'role'            => 'note',
		'aria-labelledby' => $missing_blocks_title_id,
	)
);

echo wp_kses(
	sprintf(
		'<div %1$s>%2$s<div class="mb-callout__body"><p class="mb-callout__title%3$s" id="%4$s">%5$s</p><div class="mb-callout__content">%6$s</div></div></div>',
		$missing_blocks_wrapper,
		$missing_blocks_icon ? '<span class="mb-callout__icon">' . $missing_blocks_icon . '</span>' : '',
		$missing_blocks_show_title ? '' : ' mb-visually-hidden',
		esc_attr( $missing_blocks_title_id ),
		$missing_blocks_title_html,
		$content
	),
	missing_blocks_allowed_html()
);
