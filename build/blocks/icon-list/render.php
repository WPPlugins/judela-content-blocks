<?php
/**
 * Rendu serveur — Liste à icônes (aucun JavaScript).
 *
 * Les icônes sont décoratives : une liste « avantages » se lit comme une liste.
 * Pour une liste pour / contre, l'icône « croix » ajoute un texte masqué
 * (« Non inclus : ») afin que l'information ne passe pas que par l'image.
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
		static function ( $it ) {
			return is_array( $it ) && '' !== trim( wp_strip_all_tags( (string) ( $it['text'] ?? '' ) ) );
		}
	)
);
if ( ! $missing_blocks_items ) {
	return;
}

$missing_blocks_default = (string) ( $attributes['icon'] ?? 'check' );
$missing_blocks_list    = '';
foreach ( $missing_blocks_items as $missing_blocks_it ) {
	$missing_blocks_name  = ! empty( $missing_blocks_it['icon'] ) ? (string) $missing_blocks_it['icon'] : $missing_blocks_default;
	$missing_blocks_svg   = missing_blocks_icon( $missing_blocks_name );
	$missing_blocks_text  = wp_kses(
		(string) $missing_blocks_it['text'],
		array(
			'strong' => array(),
			'em'     => array(),
			'br'     => array(),
			'a'      => array( 'href' => true ),
			'code'   => array(),
		)
	);
	$missing_blocks_sr    = 'x' === $missing_blocks_name ? '<span class="mb-visually-hidden">' . esc_html__( 'Not included:', 'judela-content-blocks' ) . ' </span>' : '';
	$missing_blocks_list .= '<li class="mb-ilist__item" data-icon="' . esc_attr( $missing_blocks_name ) . '">'
		. ( $missing_blocks_svg ? '<span class="mb-ilist__icon">' . $missing_blocks_svg . '</span>' : '' )
		. '<span class="mb-ilist__text">' . $missing_blocks_sr . $missing_blocks_text . '</span></li>';
}

$missing_blocks_extra = array(
	'class' => implode(
		' ',
		array_filter(
			array(
				'mb-ilist',
				'mb-ilist--' . sanitize_html_class( $attributes['variant'] ?? 'soft' ),
				'mb-ilist--size-' . sanitize_html_class( $attributes['size'] ?? 'm' ),
				'mb-accent--' . sanitize_html_class( $attributes['accent'] ?? 'royal' ),
				! empty( $attributes['dividers'] ) ? 'has-dividers' : '',
			)
		)
	),
	'style' => '--mb-cols:' . max( 1, min( 3, (int) ( $attributes['columns'] ?? 1 ) ) ) . ';',
);

echo wp_kses(
	sprintf(
		'<ul %1$s role="list">%2$s</ul>',
		get_block_wrapper_attributes( $missing_blocks_extra ),
		$missing_blocks_list
	),
	missing_blocks_allowed_html()
);
