/**
 * Question — interface d'édition (toujours dépliée pour éditer la réponse).
 */
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	useInnerBlocksProps,
	InspectorControls,
	RichText,
} from '@wordpress/block-editor';
import { PanelBody, TextControl } from '@wordpress/components';

const ANSWER_TEMPLATE = [
	[ 'core/paragraph', { placeholder: __( 'Answer…', 'judela-content-blocks' ) } ],
];

export default function Edit( { attributes, setAttributes } ) {
	const { question, category } = attributes;

	const blockProps = useBlockProps( {
		className: 'mb-faq__item mb-faq__item--editor',
	} );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'mb-faq__a' },
		{
			allowedBlocks: [
				'core/paragraph',
				'core/list',
				'core/image',
				'core/buttons',
				'core/heading',
				'core/table',
				'core/embed',
			],
			template: ANSWER_TEMPLATE,
		}
	);

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Question', 'judela-content-blocks' ) }>
					<TextControl
						label={ __( 'Category', 'judela-content-blocks' ) }
						help={ __(
							'Used by the filters. Use exactly the same label to group questions.',
							'judela-content-blocks'
						) }
						value={ category }
						onChange={ ( v ) => setAttributes( { category: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="mb-faq__q">
					<RichText
						tagName="span"
						className="mb-faq__qtext"
						value={ question }
						onChange={ ( v ) => setAttributes( { question: v } ) }
						placeholder={ __( 'Your question?', 'judela-content-blocks' ) }
						allowedFormats={ [ 'core/bold', 'core/italic' ] }
					/>
					{ category && (
						<span className="mb-faq__cat-badge">{ category }</span>
					) }
				</div>
				<div { ...innerBlocksProps } />
			</div>
		</>
	);
}
