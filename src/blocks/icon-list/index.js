/**
 * Liste à icônes — enregistrement côté éditeur (bloc dynamique).
 */
import { registerBlockType } from '@wordpress/blocks';

import './style.scss';
import './editor.scss';

import metadata from './block.json';
import Edit from './edit';

const icon = (
	<svg
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
		focusable="false"
	>
		<path
			d="M3.5 7l1.5 1.5L8 5.5M3.5 13l1.5 1.5L8 11.5M3.5 19l1.5 1.5L8 17.5"
			fill="none"
			stroke="#6D5BFF"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
		<path
			d="M11 7h10M11 13h10M11 19h7"
			fill="none"
			stroke="#2B4BEE"
			strokeWidth="1.8"
			strokeLinecap="round"
		/>
	</svg>
);

registerBlockType( metadata.name, {
	icon,
	edit: Edit,
	save: () => null,
} );
