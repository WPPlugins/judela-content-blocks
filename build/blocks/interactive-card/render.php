<?php
/**
 * Rendu serveur — Interactive Card.
 *
 * @package MissingBlocks
 *
 * @var array    $attributes Attributs du bloc.
 * @var string   $content    Contenu interne (non utilisé).
 * @var WP_Block $block      Instance du bloc.
 */

defined( 'ABSPATH' ) || exit;

// Textes par défaut traduisibles (seulement si l'attribut n'a jamais été défini).
$attributes += array( // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedVariableFound -- $attributes est fourni par WordPress au rendu du bloc.
	'moreLabel' => __( 'Learn more', 'judela-content-blocks' ),
);

$missing_blocks_variants = array( 'classic', 'glass', 'overlay', 'flip', 'horizontal', 'expandable' );
$missing_blocks_accents  = array( 'royal', 'violet', 'ocean', 'sunset', 'mono' );
$missing_blocks_hovers   = array( 'lift', 'glow', 'zoom', 'none' );
$missing_blocks_tags     = array( 'h2', 'h3', 'h4', 'p' );

$missing_blocks_variant = in_array( $attributes['variant'] ?? '', $missing_blocks_variants, true ) ? $attributes['variant'] : 'classic';
$missing_blocks_accent  = in_array( $attributes['accent'] ?? '', $missing_blocks_accents, true ) ? $attributes['accent'] : 'royal';
$missing_blocks_hover   = in_array( $attributes['hover'] ?? '', $missing_blocks_hovers, true ) ? $attributes['hover'] : 'lift';
$missing_blocks_tag     = in_array( $attributes['titleTag'] ?? '', $missing_blocks_tags, true ) ? $attributes['titleTag'] : 'h3';

$missing_blocks_url      = ! empty( $attributes['url'] ) ? esc_url( $attributes['url'] ) : '';
$missing_blocks_new_tab  = ! empty( $attributes['opensInNewTab'] );
$missing_blocks_cta_text = $attributes['ctaText'] ?? '';
$missing_blocks_title    = $attributes['title'] ?? '';

// Lien sur toute la carte : impossible avec flip / dépliable (conflit avec l'interaction).
$missing_blocks_stretch = $missing_blocks_url && ! empty( $attributes['linkWholeCard'] ) && ! in_array( $missing_blocks_variant, array( 'flip', 'expandable' ), true );

$missing_blocks_target = $missing_blocks_new_tab ? ' target="_blank" rel="noopener noreferrer"' : '';

$missing_blocks_wrapper = get_block_wrapper_attributes(
	array(
		'class' => implode(
			' ',
			array_filter(
				array(
					'mb-card',
					'mb-card--' . $missing_blocks_variant,
					'mb-accent--' . $missing_blocks_accent,
					'mb-hover--' . $missing_blocks_hover,
					! empty( $attributes['mediaUrl'] ) ? 'has-media' : '',
					$missing_blocks_stretch ? 'is-linked' : '',
				)
			)
		),
	)
);

/* Média */
$missing_blocks_media = '';
if ( ! empty( $attributes['mediaId'] ) ) {
	$missing_blocks_media = wp_get_attachment_image(
		(int) $attributes['mediaId'],
		'large',
		false,
		array(
			'class'   => 'mb-card__img',
			'alt'     => $attributes['mediaAlt'] ?? '',
			'loading' => 'lazy',
		)
	);
}
if ( ! $missing_blocks_media && ! empty( $attributes['mediaUrl'] ) ) {
	$missing_blocks_media = sprintf(
		'<img class="mb-card__img" src="%1$s" alt="%2$s" loading="lazy" decoding="async" />',
		esc_url( $attributes['mediaUrl'] ),
		esc_attr( $attributes['mediaAlt'] ?? '' )
	);
}
$missing_blocks_media_html = $missing_blocks_media ? '<div class="mb-card__media">' . $missing_blocks_media . '</div>' : '';

$missing_blocks_icon      = missing_blocks_icon( $attributes['icon'] ?? '' );
$missing_blocks_icon_html = ( $missing_blocks_icon && ! $missing_blocks_media_html ) || ( $missing_blocks_icon && 'glass' === $missing_blocks_variant ) ? '<span class="mb-card__icon">' . $missing_blocks_icon . '</span>' : '';

/* Titre (lien étiré si pas de bouton) */
$missing_blocks_title_inner = wp_kses_post( $missing_blocks_title );
if ( $missing_blocks_stretch && '' === trim( wp_strip_all_tags( $missing_blocks_cta_text ) ) ) {
	$missing_blocks_title_inner = '<a class="mb-card__link" href="' . $missing_blocks_url . '"' . $missing_blocks_target . '>' . $missing_blocks_title_inner . '</a>';
}

$missing_blocks_body  = '';
$missing_blocks_body .= ! empty( $attributes['badge'] ) ? '<span class="mb-card__badge">' . wp_kses_post( $attributes['badge'] ) . '</span>' : '';
$missing_blocks_body .= $missing_blocks_icon_html;
$missing_blocks_body .= ! empty( $attributes['kicker'] ) ? '<p class="mb-card__kicker">' . wp_kses_post( $attributes['kicker'] ) . '</p>' : '';
$missing_blocks_body .= '' !== $missing_blocks_title ? sprintf( '<%1$s class="mb-card__title">%2$s</%1$s>', $missing_blocks_tag, $missing_blocks_title_inner ) : '';
$missing_blocks_body .= ! empty( $attributes['text'] ) ? '<p class="mb-card__text">' . wp_kses_post( $attributes['text'] ) . '</p>' : '';

if ( 'expandable' === $missing_blocks_variant && ! empty( $attributes['moreText'] ) ) {
	$missing_blocks_body .= sprintf(
		'<details class="mb-card__more"><summary>%1$s</summary><p>%2$s</p></details>',
		wp_kses_post( $attributes['moreLabel'] ?? '' ),
		wp_kses_post( $attributes['moreText'] )
	);
}

$missing_blocks_cta = '';
if ( '' !== trim( wp_strip_all_tags( $missing_blocks_cta_text ) ) ) {
	$missing_blocks_arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
	if ( $missing_blocks_url ) {
		$missing_blocks_cta = '<a class="mb-card__cta' . ( $missing_blocks_stretch ? ' mb-card__link' : '' ) . '" href="' . $missing_blocks_url . '"' . $missing_blocks_target . '>' . wp_kses_post( $missing_blocks_cta_text ) . $missing_blocks_arrow . '</a>';
	} else {
		$missing_blocks_cta = '<span class="mb-card__cta">' . wp_kses_post( $missing_blocks_cta_text ) . $missing_blocks_arrow . '</span>';
	}
}

/* Assemblage selon la variante */
if ( 'flip' === $missing_blocks_variant ) {
	$missing_blocks_back  = '';
	$missing_blocks_back .= ! empty( $attributes['backTitle'] ) ? sprintf( '<%1$s class="mb-card__title">%2$s</%1$s>', $missing_blocks_tag, wp_kses_post( $attributes['backTitle'] ) ) : '';
	$missing_blocks_back .= ! empty( $attributes['backText'] ) ? '<p class="mb-card__text">' . wp_kses_post( $attributes['backText'] ) . '</p>' : '';
	$missing_blocks_back .= $missing_blocks_cta;

	// Sans lien au dos, la carte elle-même devient focalisable pour pouvoir la retourner au clavier.
	$missing_blocks_focus = ( $missing_blocks_url && $missing_blocks_cta ) ? '' : ' tabindex="0" role="group" aria-label="' . esc_attr( wp_strip_all_tags( $missing_blocks_title ) ) . '"';

	$missing_blocks_html = sprintf(
		'<div class="mb-card__flip"%4$s><div class="mb-card__face mb-card__face--front">%1$s<div class="mb-card__body">%2$s<span class="mb-card__hint" aria-hidden="true">↻</span></div></div><div class="mb-card__face mb-card__face--back"><div class="mb-card__body">%3$s</div></div></div>',
		$missing_blocks_media_html,
		$missing_blocks_body,
		$missing_blocks_back,
		$missing_blocks_focus
	);
} else {
	$missing_blocks_html = $missing_blocks_media_html . '<div class="mb-card__body">' . $missing_blocks_body . $missing_blocks_cta . '</div>';
}

echo wp_kses( sprintf( '<div %1$s>%2$s</div>', $missing_blocks_wrapper, $missing_blocks_html ), missing_blocks_allowed_html() );
