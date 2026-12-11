/**
 * Logo Showcase — enregistrement côté éditeur (bloc dynamique).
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
			y="8"
			width="5.5"
			height="8"
			rx="1.5"
			fill="none"
			stroke="#2B4BEE"
			strokeWidth="1.7"
		/>
		<rect
			x="9.25"
			y="8"
			width="5.5"
			height="8"
			rx="1.5"
			fill="none"
			stroke="#6D5BFF"
			strokeWidth="1.7"
		/>
		<rect
			x="16"
			y="8"
			width="5.5"
			height="8"
			rx="1.5"
			fill="none"
			stroke="#2B4BEE"
			strokeWidth="1.7"
		/>
	</svg>
);

registerBlockType( metadata.name, {
	icon,
	edit: Edit,
	save: () => null,
} );
