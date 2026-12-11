/**
 * Smart FAQ — enregistrement côté éditeur.
 */
import { registerBlockType } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';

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
		<circle
			cx="12"
			cy="12"
			r="9"
			fill="none"
			stroke="#2B4BEE"
			strokeWidth="1.8"
		/>
		<path
			d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"
			fill="none"
			stroke="#6D5BFF"
			strokeWidth="1.8"
			strokeLinecap="round"
		/>
		<path
			d="M12 17h.01"
			stroke="#6D5BFF"
			strokeWidth="2.2"
			strokeLinecap="round"
		/>
	</svg>
);

registerBlockType( metadata.name, {
	icon,
	edit: Edit,
	save: () => <InnerBlocks.Content />,
} );
