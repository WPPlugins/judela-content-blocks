/**
 * Question — enregistrement côté éditeur (styles fournis par Smart FAQ).
 */
import { registerBlockType } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';

import metadata from './block.json';
import Edit from './edit';

registerBlockType( metadata.name, {
	icon: 'editor-help',
	edit: Edit,
	save: () => <InnerBlocks.Content />,
} );
