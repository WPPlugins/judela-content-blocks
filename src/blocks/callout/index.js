/**
 * Encadré — enregistrement côté éditeur (bloc dynamique, contenu en blocs internes).
 */
import { __, _x } from '@wordpress/i18n';
import { registerBlockType, createBlock } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';

import './style.scss';
import './editor.scss';

import metadata from './block.json';
import Edit from './edit';
import { TYPES } from './types';

const icon = (
	<svg
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
		focusable="false"
	>
		<rect x="3" y="4.5" width="18" height="15" rx="3" fill="#EEF1FF" />
		<path d="M3 7.5a3 3 0 0 1 3-3h0v15h0a3 3 0 0 1-3-3z" fill="#2B4BEE" />
		<path
			d="M9.5 9.5h8M9.5 12.5h8M9.5 15.5h5"
			fill="none"
			stroke="#6D5BFF"
			strokeWidth="1.6"
			strokeLinecap="round"
		/>
	</svg>
);

const isTakeaways = ( a ) => a.type === 'note' && a.icon === 'bookmark';

// Une variation par type (insertion directe « Astuce », « Attention »… et changement de type),
// plus « À retenir » : liste à puces prête à remplir.
const variations = [
	...Object.entries( TYPES ).map( ( [ type, t ] ) => ( {
		name: type,
		title: t.label,
		// metadata.description n'est pas traduit côté JS : même chaîne et même contexte
		// que block.json, pour reprendre sa traduction.
		description: _x(
			'Highlighted box for a tip, a warning, key takeaways or a note. Six types, four styles, any blocks inside, no JavaScript.',
			'block description',
			'judela-content-blocks'
		),
		attributes: { type },
		isDefault: type === 'info',
		scope: [ 'inserter', 'transform' ],
		isActive: ( a ) => a.type === type && ! isTakeaways( a ),
	} ) ),
	{
		name: 'takeaways',
		title: __( 'Key takeaways', 'judela-content-blocks' ),
		description: __(
			'Summary box for an article: the essential points in a list.',
			'judela-content-blocks'
		),
		keywords: [ __( 'summary', 'judela-content-blocks' ), 'tl;dr' ],
		attributes: {
			type: 'note',
			icon: 'bookmark',
			title: __( 'Key takeaways', 'judela-content-blocks' ),
		},
		innerBlocks: [
			[
				'core/list',
				{},
				[
					[ 'core/list-item' ],
					[ 'core/list-item' ],
					[ 'core/list-item' ],
				],
			],
		],
		scope: [ 'inserter', 'transform' ],
		isActive: isTakeaways,
	},
];

// Transformer un ou plusieurs paragraphes / listes en encadré, et inversement.
const transforms = {
	from: [
		{
			type: 'block',
			isMultiBlock: true,
			blocks: [
				'core/paragraph',
				'core/list',
				'core/heading',
				'core/quote',
			],
			// Reçoit les blocs complets (et non leurs seuls attributs), comme core/group.
			__experimentalConvert: ( blocks ) =>
				createBlock(
					metadata.name,
					{},
					blocks.map( ( b ) =>
						createBlock( b.name, b.attributes, b.innerBlocks )
					)
				),
		},
	],
	to: [
		{
			type: 'block',
			blocks: [ 'core/group' ],
			transform: ( attrs, innerBlocks ) =>
				createBlock( 'core/group', {}, innerBlocks ),
		},
	],
};

registerBlockType( metadata.name, {
	icon,
	variations,
	transforms,
	edit: Edit,
	save: () => <InnerBlocks.Content />,
} );
