<?php
/**
 * Smart FAQ : outils partagés par le rendu (texte de recherche, réponse seule).
 *
 * @package MissingBlocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Texte de recherche : sans balises, sans accents, en minuscules, espaces réduits.
 *
 * @param string $text Texte.
 * @return string
 */
function missing_blocks_faq_normalize( $text ) {
	$text = remove_accents( wp_strip_all_tags( html_entity_decode( (string) $text, ENT_QUOTES, 'UTF-8' ) ) );
	return trim( preg_replace( '/\s+/u', ' ', mb_strtolower( $text, 'UTF-8' ) ) );
}

/**
 * Réponse seule (contenu de .mb-faq__a), lue dans le rendu d'une question.
 * Évite de rendre une seconde fois les blocs de la réponse.
 *
 * @param string   $item_html Rendu du bloc Question.
 * @param WP_Block $item      Bloc Question (repli si le balisage a été modifié par un filtre).
 * @return string
 */
function missing_blocks_faq_answer_html( $item_html, $item ) {
	$open  = '<div class="mb-faq__a">';
	$start = strpos( $item_html, $open );
	$end   = strrpos( $item_html, '</div></details>' );
	if ( false !== $start && false !== $end && $end > $start ) {
		$start += strlen( $open );
		return substr( $item_html, $start, $end - $start );
	}
	// Balisage inattendu (filtre tiers) : rendu des blocs de la réponse.
	$html = '';
	foreach ( $item->inner_blocks as $inner ) {
		$html .= $inner->render();
	}
	return $html;
}
