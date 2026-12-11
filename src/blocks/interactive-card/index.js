/**
 * Interactive Card — enregistrement côté éditeur.
 * Bloc dynamique : le rendu public est fait par render.php (save = null),
 * donc aucune erreur de validation lors des futures mises à jour du markup.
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
			y="6"
			width="13"
			height="15"
			rx="2.5"
			fill="none"
			stroke="#2B4BEE"
			strokeWidth="1.8"
		/>
		<path
			d="M8 3h10.5A2.5 2.5 0 0 1 21 5.5V16"
			fill="none"
			stroke="#6D5BFF"
			strokeWidth="1.8"
			strokeLinecap="round"
		/>
		<path
			d="M6.5 15.5h6M6.5 18h4"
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
