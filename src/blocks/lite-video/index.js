/**
 * Vidéo légère — enregistrement côté éditeur (bloc dynamique).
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
		<rect
			x="2.5"
			y="5"
			width="19"
			height="14"
			rx="3"
			fill="none"
			stroke="#2B4BEE"
			strokeWidth="1.7"
		/>
		<path d="M10 9v6l5-3z" fill="#6D5BFF" />
	</svg>
);

registerBlockType( metadata.name, {
	icon,
	edit: Edit,
	save: () => null,
} );
