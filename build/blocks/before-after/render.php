<?php
/**
 * Rendu serveur — Before / After.
 *
 * Le curseur est un vrai <input type="range"> transparent posé sur l'image :
 * clavier, tactile et lecteurs d'écran fonctionnent nativement. Sans JS,
 * le comparateur s'affiche à sa position initiale.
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
	'beforeLabel' => __( 'Before', 'judela-content-blocks' ),
	'afterLabel'  => __( 'After', 'judela-content-blocks' ),
);

if ( empty( $attributes['beforeUrl'] ) || empty( $attributes['afterUrl'] ) ) {
	return;
}

$missing_blocks_vertical = 'vertical' === ( $attributes['orientation'] ?? '' );
$missing_blocks_ratio    = in_array( $attributes['ratio'] ?? '', array( '16/9', '3/2', '4/3', '1/1', 'auto' ), true ) ? $attributes['ratio'] : '16/9';
$missing_blocks_handle   = 'line' === ( $attributes['handle'] ?? '' ) ? 'line' : 'circle';
$missing_blocks_pos      = max( 0, min( 100, (float) ( $attributes['start'] ?? 50 ) ) );

/**
 * Image de la médiathèque (srcset) ou URL brute.
 */
$missing_blocks_image = static function ( $id, $url, $alt, $css_class ) {
	if ( $id ) {
		$html = wp_get_attachment_image(
			(int) $id,
			'full',
			false,
			array(
				'class'    => $css_class,
				'alt'      => $alt,
				'loading'  => 'lazy',
				'decoding' => 'async',
				'sizes'    => '(max-width: 1200px) 100vw, 1200px',
			)
		);
		if ( $html ) {
			return $html;
		}
	}
	return sprintf( '<img class="%1$s" src="%2$s" alt="%3$s" loading="lazy" decoding="async" />', esc_attr( $css_class ), esc_url( $url ), esc_attr( $alt ) );
};

$missing_blocks_before = $missing_blocks_image( $attributes['beforeId'] ?? 0, $attributes['beforeUrl'], $attributes['beforeAlt'] ?? '', 'mb-ba__img mb-ba__img--before' );
$missing_blocks_after  = $missing_blocks_image( $attributes['afterId'] ?? 0, $attributes['afterUrl'], $attributes['afterAlt'] ?? '', 'mb-ba__img mb-ba__img--after' );

$missing_blocks_style = '--mb-pos:' . $missing_blocks_pos . '%;';
if ( 'auto' !== $missing_blocks_ratio ) {
	$missing_blocks_style .= 'aspect-ratio:' . str_replace( '/', ' / ', $missing_blocks_ratio ) . ';';
}

$missing_blocks_context = array(
	'pos'      => $missing_blocks_pos,
	'follow'   => ! empty( $attributes['followPointer'] ),
	'vertical' => $missing_blocks_vertical,
	'before'   => $attributes['beforeLabel'] ?? '',
	'after'    => $attributes['afterLabel'] ?? '',
);

$missing_blocks_wrapper = get_block_wrapper_attributes(
	array(
		'class'                   => implode(
			' ',
			array(
				'mb-ba',
				'mb-ba--' . ( $missing_blocks_vertical ? 'vertical' : 'horizontal' ),
				'mb-ba--handle-' . $missing_blocks_handle,
				'auto' === $missing_blocks_ratio ? 'mb-ba--ratio-auto' : '',
			)
		),
		'style'                   => $missing_blocks_style,
		'data-wp-interactive'     => 'missing-blocks/before-after',
		'data-wp-context'         => wp_json_encode( $missing_blocks_context ),
		'data-wp-watch'           => 'callbacks.sync',
		'data-wp-on--pointermove' => 'actions.follow',
	)
);

$missing_blocks_labels = '';
if ( ! empty( $attributes['showLabels'] ) ) {
	if ( '' !== ( $attributes['beforeLabel'] ?? '' ) ) {
		$missing_blocks_labels .= '<span class="mb-ba__label mb-ba__label--before" aria-hidden="true">' . esc_html( $attributes['beforeLabel'] ) . '</span>';
	}
	if ( '' !== ( $attributes['afterLabel'] ?? '' ) ) {
		$missing_blocks_labels .= '<span class="mb-ba__label mb-ba__label--after" aria-hidden="true">' . esc_html( $attributes['afterLabel'] ) . '</span>';
	}
}

/* translators: 1: libellé « avant », 2: libellé « après ». */
$missing_blocks_aria = sprintf( __( 'Compare %1$s and %2$s', 'judela-content-blocks' ), $attributes['beforeLabel'] ?? __( 'before', 'judela-content-blocks' ), $attributes['afterLabel'] ?? __( 'after', 'judela-content-blocks' ) );

$missing_blocks_arrows = $missing_blocks_vertical
	? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 9l4-4 4 4M8 15l4 4 4-4"/></svg>'
	: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/></svg>';

echo wp_kses(
	sprintf(
		'<div %1$s>%2$s<div class="mb-ba__before">%3$s</div>%4$s<input class="mb-ba__range" type="range" min="0" max="100" step="0.5" value="%5$s" aria-label="%6$s" aria-orientation="%7$s" data-wp-on--input="actions.move" /><div class="mb-ba__handle" aria-hidden="true"><span class="mb-ba__knob">%8$s</span></div></div>',
		$missing_blocks_wrapper,
		$missing_blocks_after,
		$missing_blocks_before,
		$missing_blocks_labels,
		esc_attr( $missing_blocks_pos ),
		esc_attr( $missing_blocks_aria ),
		$missing_blocks_vertical ? 'vertical' : 'horizontal',
		$missing_blocks_arrows
	),
	missing_blocks_allowed_html()
);
