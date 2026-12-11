/**
 * Chiffres clés — enregistrement côté éditeur (bloc dynamique).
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
			d="M3.5 19.5h17"
			fill="none"
			stroke="#2B4BEE"
			strokeWidth="1.7"
			strokeLinecap="round"
		/>
		<rect x="5" y="11" width="3.2" height="6" rx="1" fill="#2B4BEE" />
		<rect x="10.4" y="7" width="3.2" height="10" rx="1" fill="#6D5BFF" />
		<rect x="15.8" y="4" width="3.2" height="13" rx="1" fill="#2B4BEE" />
	</svg>
);

registerBlockType( metadata.name, {
	icon,
	edit: Edit,
	save: () => null,
} );
