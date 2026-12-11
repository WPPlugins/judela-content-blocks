/**
 * Before / After — enregistrement côté éditeur (bloc dynamique).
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
			x="3"
			y="4"
			width="18"
			height="16"
			rx="2.5"
			fill="none"
			stroke="#2B4BEE"
			strokeWidth="1.8"
		/>
		<path
			d="M12 2v20"
			stroke="#6D5BFF"
			strokeWidth="1.8"
			strokeLinecap="round"
		/>
		<path
			d="M9 10l-2 2 2 2M15 10l2 2-2 2"
			fill="none"
			stroke="#2B4BEE"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

registerBlockType( metadata.name, {
	icon,
	edit: Edit,
	save: () => null,
} );
