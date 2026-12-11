<?php
/**
 * Balises et attributs autorisés pour la sortie HTML des blocs.
 *
 * Base : la liste « post » de WordPress, complétée par ce que les blocs
 * produisent légitimement (icônes SVG, curseur <input type="range">,
 * images responsives, attributs ARIA et d'interactivité).
 *
 * @package MissingBlocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Liste blanche pour wp_kses(), calculée une fois par requête.
 *
 * @return array<string, array<string, bool>>
 */
function missing_blocks_allowed_html() {
	static $allowed = null;
	if ( null !== $allowed ) {
		return $allowed;
	}

	$allowed = wp_kses_allowed_html( 'post' );

	// Attributs ajoutés à toutes les balises.
	$global = array_fill_keys(
		array(
			'hidden',
			'tabindex',
			'role',
			'aria-atomic',
			'aria-controls',
			'aria-current',
			'aria-expanded',
			'aria-haspopup',
			'aria-hidden',
			'aria-label',
			'aria-labelledby',
			'aria-live',
			'aria-orientation',
			'aria-pressed',
			'aria-roledescription',
			'aria-valuetext',
			'data-*', // Directives de l'Interactivity API (data-wp-*) et réglages des scripts (data-mb-*).
		),
		true
	);

	// Icônes SVG (dessins statiques : aucun attribut d'événement ni de lien).
	$paint = array_fill_keys( array( 'class', 'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'opacity' ), true );

	$allowed['svg']    = $paint + array_fill_keys( array( 'viewbox', 'xmlns', 'width', 'height', 'aria-hidden', 'focusable', 'role' ), true );
	$allowed['path']   = $paint + array( 'd' => true );
	$allowed['circle'] = $paint + array_fill_keys( array( 'cx', 'cy', 'r' ), true );

	// Curseur du comparateur avant / après et champ de recherche de la FAQ.
	$allowed['input'] = array_fill_keys( array( 'id', 'class', 'type', 'name', 'value', 'min', 'max', 'step', 'placeholder', 'autocomplete' ), true );

	// Images responsives (wp_get_attachment_image) et chargement différé.
	$allowed['img'] = array_merge(
		$allowed['img'] ?? array(),
		array_fill_keys( array( 'srcset', 'sizes', 'decoding', 'loading', 'fetchpriority', 'width', 'height' ), true )
	);

	$allowed['details'] = array_merge( $allowed['details'] ?? array(), array_fill_keys( array( 'open', 'name' ), true ) );

	foreach ( $allowed as $tag => $attrs ) {
		$allowed[ $tag ] = array_merge( is_array( $attrs ) ? $attrs : array(), $global );
	}

	return $allowed;
}
