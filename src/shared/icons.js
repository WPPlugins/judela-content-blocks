/**
 * Jeu d'icônes partagé (mêmes tracés que includes/icons.php).
 */
import { __ } from '@wordpress/i18n';

export const ICON_PATHS = {
	sparkles:
		'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
	bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
	layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
	shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
	chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
	rocket: '<path d="M5 15c-1.5 1.5-2 4-2 6 2 0 4.5-.5 6-2"/><path d="M9 15l-3-3c1-4 4.5-8.5 12-9-.5 7.5-5 11-9 12z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
	heart: '<path d="M12 20s-7.5-4.5-7.5-10A4.5 4.5 0 0 1 12 7.5 4.5 4.5 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10z"/>',
	sliders:
		'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
	globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
	cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
	check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
	x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
	arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
	star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
	users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 20a6.5 6.5 0 0 0-2.5-5.1"/>',
	clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
	info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5h.01"/>',
	bulb: '<path d="M9.5 17.5h5M10.5 20.5h3"/><path d="M12 3.5a5.5 5.5 0 0 0-3.3 9.9c.6.5.8 1.1.8 1.8v.3h5v-.3c0-.7.3-1.3.8-1.8A5.5 5.5 0 0 0 12 3.5z"/>',
	alert: '<path d="M10.3 4.6L2.9 17.5A2 2 0 0 0 4.6 20.5h14.8a2 2 0 0 0 1.7-3L13.7 4.6a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4M12 17h.01"/>',
	danger: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5M12 16h.01"/>',
	success:
		'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/>',
	pencil: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
	bookmark: '<path d="M7 3.5h10v17l-5-3.5-5 3.5z"/>',
};

export const ICON_OPTIONS = [
	{ label: __( 'None', 'judela-content-blocks' ), value: '' },
	{ label: __( 'Sparkles', 'judela-content-blocks' ), value: 'sparkles' },
	{ label: __( 'Bolt', 'judela-content-blocks' ), value: 'bolt' },
	{ label: __( 'Layers', 'judela-content-blocks' ), value: 'layers' },
	{ label: __( 'Shield', 'judela-content-blocks' ), value: 'shield' },
	{ label: __( 'Chart', 'judela-content-blocks' ), value: 'chart' },
	{ label: __( 'Rocket', 'judela-content-blocks' ), value: 'rocket' },
	{ label: __( 'Heart', 'judela-content-blocks' ), value: 'heart' },
	{ label: __( 'Settings', 'judela-content-blocks' ), value: 'sliders' },
	{ label: __( 'Globe', 'judela-content-blocks' ), value: 'globe' },
	{ label: __( 'Cube', 'judela-content-blocks' ), value: 'cube' },
	{ label: __( 'Check', 'judela-content-blocks' ), value: 'check' },
	{ label: __( 'Cross', 'judela-content-blocks' ), value: 'x' },
	{ label: __( 'Arrow', 'judela-content-blocks' ), value: 'arrow' },
	{ label: __( 'Star', 'judela-content-blocks' ), value: 'star' },
	{ label: __( 'People', 'judela-content-blocks' ), value: 'users' },
	{ label: __( 'Clock', 'judela-content-blocks' ), value: 'clock' },
	{ label: __( 'Info', 'judela-content-blocks' ), value: 'info' },
	{ label: __( 'Light bulb', 'judela-content-blocks' ), value: 'bulb' },
	{ label: __( 'Warning', 'judela-content-blocks' ), value: 'alert' },
	{ label: __( 'Exclamation', 'judela-content-blocks' ), value: 'danger' },
	{ label: __( 'Check circle', 'judela-content-blocks' ), value: 'success' },
	{ label: __( 'Pencil', 'judela-content-blocks' ), value: 'pencil' },
	{ label: __( 'Bookmark', 'judela-content-blocks' ), value: 'bookmark' },
];

/**
 * Icône SVG (ou null).
 *
 * @param {Object} props
 * @param {string} props.name Nom de l'icône.
 */
export function Icon( { name } ) {
	if ( ! name || ! ICON_PATHS[ name ] ) {
		return null;
	}
	return (
		<svg
			viewBox="0 0 24 24"
			width="24"
			height="24"
			// Les menus et boutons de WordPress imposent fill: currentColor aux svg.
			style={ { fill: 'none' } }
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			focusable="false"
			dangerouslySetInnerHTML={ { __html: ICON_PATHS[ name ] } }
		/>
	);
}
