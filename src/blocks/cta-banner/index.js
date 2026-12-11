/**
 * Bannière d'appel à l'action — enregistrement côté éditeur
 * (bloc dynamique, boutons en blocs internes).
 */
import { __ } from '@wordpress/i18n';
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
		<rect x="2.5" y="5" width="19" height="14" rx="3" fill="#2B4BEE" />
		<path
			d="M6 9.5h8M6 12.5h5"
			fill="none"
			stroke="#fff"
			strokeWidth="1.6"
			strokeLinecap="round"
		/>
		<rect x="13.5" y="13.5" width="5.5" height="3" rx="1.5" fill="#fff" />
	</svg>
);

// Une variation par mise en page (insertion directe et changement depuis le sélecteur de bloc).
const variations = [
	{
		name: 'center',
		title: __( 'CTA Banner', 'judela-content-blocks' ),
		attributes: { layout: 'center' },
		isDefault: true,
		scope: [ 'inserter', 'transform' ],
	},
	{
		name: 'split',
		title: __( 'CTA Banner – split', 'judela-content-blocks' ),
		description: __(
			'Text on the left, buttons on the right: ideal at the end of an article.',
			'judela-content-blocks'
		),
		attributes: { layout: 'split', variant: 'soft' },
		scope: [ 'inserter', 'transform' ],
	},
	{
		name: 'media',
		title: __( 'CTA Banner – with image', 'judela-content-blocks' ),
		description: __(
			'Call to action next to a product screenshot or an illustration.',
			'judela-content-blocks'
		),
		attributes: { layout: 'media', variant: 'dark' },
		scope: [ 'inserter', 'transform' ],
	},
].map( ( v ) => ( {
	...v,
	isActive: ( a ) => a.layout === v.attributes.layout,
} ) );

registerBlockType( metadata.name, {
	icon,
	variations,
	edit: Edit,
	save: () => <InnerBlocks.Content />,
} );
