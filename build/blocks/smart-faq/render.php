<?php
/**
 * Rendu serveur — Smart FAQ.
 *
 * Chaque question est un <details> natif (fonctionne sans JS ; l'attribut
 * « name » donne l'accordéon exclusif natif). La recherche et les filtres
 * utilisent l'Interactivity API ; le texte indexé est précalculé ici
 * (minuscules, sans accents).
 *
 * @package MissingBlocks
 *
 * @var array    $attributes Attributs du bloc.
 * @var string   $content    Non utilisé (les questions sont rendues une par une).
 * @var WP_Block $block      Instance du bloc.
 */

defined( 'ABSPATH' ) || exit;

// Textes par défaut traduisibles (seulement si l'attribut n'a jamais été défini).
$attributes += array( // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedVariableFound -- $attributes est fourni par WordPress au rendu du bloc.
	'searchPlaceholder' => __( 'Search a question…', 'judela-content-blocks' ),
	'allLabel'          => __( 'All', 'judela-content-blocks' ),
	'emptyText'         => __( 'No question matches your search.', 'judela-content-blocks' ),
);

$missing_blocks_items = array();
foreach ( $block->inner_blocks as $missing_blocks_inner ) {
	if ( 'missing-blocks/faq-item' === $missing_blocks_inner->name && '' !== trim( wp_strip_all_tags( $missing_blocks_inner->attributes['question'] ?? '' ) ) ) {
		$missing_blocks_items[] = $missing_blocks_inner;
	}
}
if ( ! $missing_blocks_items ) {
	return;
}

$missing_blocks_uid     = wp_unique_id( 'mb-faq-' );
$missing_blocks_accent  = in_array( $attributes['accent'] ?? '', array( 'royal', 'violet', 'ocean', 'sunset', 'mono' ), true ) ? $attributes['accent'] : 'royal';
$missing_blocks_style   = 'minimal' === ( $attributes['style'] ?? '' ) ? 'minimal' : 'cards';
$missing_blocks_search  = ! empty( $attributes['showSearch'] );
$missing_blocks_filters = ! empty( $attributes['showFilters'] );

/* Questions : rendu, index de recherche, catégories, ancres, schéma. */
$missing_blocks_index  = array();
$missing_blocks_cats   = array();
$missing_blocks_html   = '';
$missing_blocks_schema = array();
$missing_blocks_ids    = array();

foreach ( $missing_blocks_items as $missing_blocks_i => $missing_blocks_item ) {
	$missing_blocks_question = $missing_blocks_item->attributes['question'];
	$missing_blocks_cat      = trim( (string) ( $missing_blocks_item->attributes['category'] ?? '' ) );
	$missing_blocks_answer   = $missing_blocks_item->render();

	// Contenu de la réponse seul (recherche et schéma), lu dans le rendu ci-dessus : un seul rendu par question.
	$missing_blocks_answer_html = missing_blocks_faq_answer_html( $missing_blocks_answer, $missing_blocks_item );

	if ( '' !== $missing_blocks_cat && ! in_array( $missing_blocks_cat, $missing_blocks_cats, true ) ) {
		$missing_blocks_cats[] = $missing_blocks_cat;
	}

	$missing_blocks_index[] = array(
		't' => missing_blocks_faq_normalize( $missing_blocks_question . ' ' . $missing_blocks_answer_html ),
		'c' => $missing_blocks_cat,
	);

	// Ancre stable et unique (liens directs vers une question).
	$missing_blocks_anchor = sanitize_title( wp_strip_all_tags( $missing_blocks_question ) );
	$missing_blocks_anchor = '' !== $missing_blocks_anchor ? $missing_blocks_anchor : $missing_blocks_uid . '-' . $missing_blocks_i;
	while ( in_array( $missing_blocks_anchor, $missing_blocks_ids, true ) ) {
		$missing_blocks_anchor .= '-' . $missing_blocks_i;
	}
	$missing_blocks_ids[] = $missing_blocks_anchor;

	$missing_blocks_p = new WP_HTML_Tag_Processor( $missing_blocks_answer );
	if ( $missing_blocks_p->next_tag( 'details' ) ) {
		$missing_blocks_p->set_attribute( 'id', $missing_blocks_anchor );
		$missing_blocks_p->set_attribute( 'data-wp-context', wp_json_encode( array( 'index' => $missing_blocks_i ) ) );
		$missing_blocks_p->set_attribute( 'data-wp-bind--hidden', '!state.isVisible' );
		if ( ! empty( $attributes['singleOpen'] ) ) {
			$missing_blocks_p->set_attribute( 'name', $missing_blocks_uid );
		}
		if ( 0 === $missing_blocks_i && ! empty( $attributes['openFirst'] ) ) {
			$missing_blocks_p->set_attribute( 'open', true );
		}
		$missing_blocks_answer = $missing_blocks_p->get_updated_html();
	}
	$missing_blocks_html .= $missing_blocks_answer;

	$missing_blocks_schema[] = array(
		'@type'          => 'Question',
		'name'           => wp_strip_all_tags( $missing_blocks_question ),
		'acceptedAnswer' => array(
			'@type' => 'Answer',
			'text'  => trim(
				wp_kses(
					$missing_blocks_answer_html,
					array(
						'a'      => array( 'href' => true ),
						'p'      => array(),
						'br'     => array(),
						'ul'     => array(),
						'ol'     => array(),
						'li'     => array(),
						'strong' => array(),
						'em'     => array(),
						'b'      => array(),
						'i'      => array(),
					)
				)
			),
		),
	);
}

$missing_blocks_total = count( $missing_blocks_items );

// État dérivé évalué côté serveur (mêmes getters que view.js).
wp_interactivity_state(
	'missing-blocks/faq',
	array(
		// Au rendu initial : aucune recherche ni filtre, tout est visible.
		'isVisible'  => static function () {
			return true;
		},
		'catPressed' => static function () {
			$ctx = wp_interactivity_get_context();
			return ( $ctx['cat'] ?? '' ) === ( $ctx['value'] ?? null ) ? 'true' : 'false';
		},
		'noResults'  => static function () {
			return false;
		},
		'countText'  => '',
	)
);

$missing_blocks_wrapper = get_block_wrapper_attributes(
	array(
		'class'               => 'mb-faq mb-faq--' . $missing_blocks_style . ' mb-accent--' . $missing_blocks_accent,
		'data-wp-interactive' => 'missing-blocks/faq',
		'data-wp-context'     => wp_json_encode(
			array(
				'query' => '',
				'cat'   => '',
				'items' => $missing_blocks_index,
				/* translators: %d: nombre de questions. */
				'one'   => __( '%d question', 'judela-content-blocks' ),
				/* translators: %d: nombre de questions. */
				'many'  => __( '%d questions', 'judela-content-blocks' ),
			)
		),
		'data-wp-init'        => 'callbacks.openFromHash',
	)
);

/* Barre d'outils : recherche + filtres. */
$missing_blocks_tools = '';
if ( $missing_blocks_search ) {
	$missing_blocks_tools .= sprintf(
		'<div class="mb-faq__search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><label class="mb-visually-hidden" for="%1$s-search">%2$s</label><input id="%1$s-search" type="search" autocomplete="off" placeholder="%3$s" data-wp-on--input="actions.search" /></div>',
		esc_attr( $missing_blocks_uid ),
		esc_html__( 'Search the FAQ', 'judela-content-blocks' ),
		esc_attr( $attributes['searchPlaceholder'] ?? '' )
	);
}
if ( $missing_blocks_filters && count( $missing_blocks_cats ) > 1 ) {
	$missing_blocks_buttons = sprintf(
		'<button type="button" class="mb-faq__filter" data-wp-context=\'%1$s\' data-wp-on--click="actions.filter" data-wp-bind--aria-pressed="state.catPressed" aria-pressed="true">%2$s</button>',
		esc_attr( wp_json_encode( array( 'value' => '' ) ) ),
		esc_html( $attributes['allLabel'] ?? '' )
	);
	foreach ( $missing_blocks_cats as $missing_blocks_cat ) {
		$missing_blocks_buttons .= sprintf(
			'<button type="button" class="mb-faq__filter" data-wp-context=\'%1$s\' data-wp-on--click="actions.filter" data-wp-bind--aria-pressed="state.catPressed" aria-pressed="false">%2$s</button>',
			esc_attr( wp_json_encode( array( 'value' => $missing_blocks_cat ) ) ),
			esc_html( $missing_blocks_cat )
		);
	}
	$missing_blocks_tools .= '<div class="mb-faq__filters" role="group" aria-label="' . esc_attr__( 'Filter by category', 'judela-content-blocks' ) . '">' . $missing_blocks_buttons . '</div>';
}
if ( '' !== $missing_blocks_tools ) {
	$missing_blocks_tools = '<div class="mb-faq__tools">' . $missing_blocks_tools . '</div>';
}

/* Compteur annoncé aux lecteurs d'écran + message « aucun résultat ». */
$missing_blocks_status = '<p class="mb-visually-hidden" role="status" aria-live="polite" data-wp-text="state.countText"></p>';
$missing_blocks_empty  = '<p class="mb-faq__empty" hidden data-wp-bind--hidden="!state.noResults">' . esc_html( $attributes['emptyText'] ?? '' ) . '</p>';

echo wp_kses(
	sprintf(
		'<div %1$s>%2$s%3$s<div class="mb-faq__list">%4$s</div>%5$s</div>',
		$missing_blocks_wrapper,
		$missing_blocks_tools,
		$missing_blocks_status,
		$missing_blocks_html,
		$missing_blocks_empty
	),
	missing_blocks_allowed_html()
);

/* Données structurées FAQPage : une seule fois par page. */
if ( ! empty( $attributes['schema'] ) && ! did_action( 'missing_blocks_faq_schema' ) ) {
	do_action( 'missing_blocks_faq_schema' );
	wp_print_inline_script_tag(
		wp_json_encode(
			array(
				'@context'   => 'https://schema.org',
				'@type'      => 'FAQPage',
				'mainEntity' => $missing_blocks_schema,
			),
			JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG
		),
		array( 'type' => 'application/ld+json' )
	);
}
