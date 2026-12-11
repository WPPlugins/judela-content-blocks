/**
 * Sommaire — enregistrement côté éditeur (bloc dynamique).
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
			d="M4 6h2M9 6h11M4 12h2M9 12h11M7 18h2M12 18h8"
			fill="none"
			stroke="#2B4BEE"
			strokeWidth="1.8"
			strokeLinecap="round"
		/>
		<path
			d="M9 12h11"
			fill="none"
			stroke="#6D5BFF"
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
