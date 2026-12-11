<?php
/**
 * Rendu serveur — Question (enfant de Smart FAQ).
 * Le parent complète l'élément <details> (name, open, contexte de filtrage).
 *
 * @package MissingBlocks
 *
 * @var array    $attributes Attributs du bloc.
 * @var string   $content    Réponse (blocs internes).
 * @var WP_Block $block      Instance du bloc.
 */

defined( 'ABSPATH' ) || exit;

if ( '' === trim( wp_strip_all_tags( $attributes['question'] ?? '' ) ) ) {
	return;
}

$missing_blocks_icon = '<span class="mb-faq__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>';

echo wp_kses(
	sprintf(
		'<details %1$s><summary class="mb-faq__q"><span class="mb-faq__qtext">%2$s</span>%3$s</summary><div class="mb-faq__a">%4$s</div></details>',
		get_block_wrapper_attributes( array( 'class' => 'mb-faq__item' ) ),
		$attributes['question'],
		$missing_blocks_icon,
		$content
	),
	missing_blocks_allowed_html()
);
