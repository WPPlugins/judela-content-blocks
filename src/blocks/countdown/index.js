/**
 * Compte à rebours — enregistrement côté éditeur (bloc dynamique).
 */
import { __ } from '@wordpress/i18n';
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
		<circle cx="12" cy="13" r="8.5" fill="#2B4BEE" />
		<rect x="10" y="1.5" width="4" height="2.5" rx="1" fill="#2B4BEE" />
		<path
			d="M12 8.5V13l3 2"
			fill="none"
			stroke="#fff"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

// Une variation par style (insertion directe et changement depuis le sélecteur de bloc).
const variations = [
	{
		name: 'cards',
		title: __( 'Countdown', 'judela-content-blocks' ),
		attributes: { variant: 'cards' },
		isDefault: true,
		scope: [ 'inserter', 'transform' ],
	},
	{
		name: 'solid',
		title: __( 'Countdown – solid', 'judela-content-blocks' ),
		description: __(
			'Numbers in colored tiles: eye-catching for a promotion.',
			'judela-content-blocks'
		),
		attributes: { variant: 'solid' },
		scope: [ 'inserter', 'transform' ],
	},
	{
		name: 'minimal',
		title: __( 'Countdown – minimal', 'judela-content-blocks' ),
		description: __(
			'Large numbers separated by colons, without tiles.',
			'judela-content-blocks'
		),
		attributes: { variant: 'minimal' },
		scope: [ 'inserter', 'transform' ],
	},
].map( ( v ) => ( {
	...v,
	isActive: ( a ) => a.variant === v.attributes.variant,
} ) );

registerBlockType( metadata.name, {
	icon,
	variations,
	edit: Edit,
	save: () => null,
} );
