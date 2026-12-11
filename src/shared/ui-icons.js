/**
 * Icônes d'interface en SVG pour les boutons placés dans le canevas de l'éditeur.
 * Les Dashicons (icon="trash"…) n'y sont pas chargées : leurs boutons y deviennent invisibles.
 */

/**
 * Icône SVG à un seul tracé.
 *
 * @param {string} d Tracé SVG (attribut d).
 * @return {Element} Élément SVG.
 */
const svg = ( d ) => (
	<svg
		viewBox="0 0 24 24"
		width="24"
		height="24"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
		focusable="false"
	>
		<path
			d={ d }
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

export const ICON_PREV = svg( 'M14.5 6l-6 6 6 6' );
export const ICON_NEXT = svg( 'M9.5 6l6 6-6 6' );
export const ICON_UP = svg( 'M6 14.5l6-6 6 6' );
export const ICON_DOWN = svg( 'M6 9.5l6 6 6-6' );
export const ICON_PLUS = svg( 'M12 5v14M5 12h14' );
export const ICON_TRASH = svg(
	'M5 7h14M10 11v6M14 11v6M6.5 7l1 12.5h9l1-12.5M9.5 7V4.5h5V7'
);
export const ICON_VIDEO = svg(
	'M4.5 5.5h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM10 9.5v5l4.5-2.5z'
);
