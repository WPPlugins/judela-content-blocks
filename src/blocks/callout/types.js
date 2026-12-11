/**
 * Encadré — types (libellé par défaut + icône), partagés par l'éditeur et les variations.
 * Mêmes valeurs que render.php.
 */
import { __ } from '@wordpress/i18n';

export const TYPES = {
	info: { label: __( 'Info', 'judela-content-blocks' ), icon: 'info' },
	tip: { label: __( 'Tip', 'judela-content-blocks' ), icon: 'bulb' },
	success: { label: __( 'Success', 'judela-content-blocks' ), icon: 'success' },
	warning: { label: __( 'Warning', 'judela-content-blocks' ), icon: 'alert' },
	danger: { label: __( 'Important', 'judela-content-blocks' ), icon: 'danger' },
	note: { label: __( 'Note', 'judela-content-blocks' ), icon: 'pencil' },
};

export const TYPE_OPTIONS = Object.entries( TYPES ).map( ( [ value, t ] ) => ( {
	value,
	label: t.label,
} ) );
