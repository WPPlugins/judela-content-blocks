/**
 * Avis clients — enregistrement côté éditeur (bloc dynamique).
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
			d="M4 5h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 17h-8l-4.5 3.5V17H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 5z"
			fill="none"
			stroke="#2B4BEE"
			strokeWidth="1.7"
			strokeLinejoin="round"
		/>
		<path
			d="M9.5 9.5H8a1 1 0 0 0-1 1V12h2.5zM15.5 9.5H14a1 1 0 0 0-1 1V12h2.5z"
			fill="#6D5BFF"
		/>
	</svg>
);

registerBlockType( metadata.name, {
	icon,
	edit: Edit,
	save: () => null,
} );
