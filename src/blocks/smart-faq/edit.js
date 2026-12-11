/**
 * Smart FAQ — interface d'édition.
 */
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	useInnerBlocksProps,
	InspectorControls,
	RichText,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	TextControl,
} from '@wordpress/components';

import { ACCENTS } from '../../shared/options';

const ITEM = 'missing-blocks/faq-item';

const TEMPLATE = [
	[
		ITEM,
		{
			question: __( 'How do I install the plugin?', 'judela-content-blocks' ),
			category: __( 'Installation', 'judela-content-blocks' ),
		},
		[
			[
				'core/paragraph',
				{
					content: __(
						'Go to Plugins › Add New, search for its name and click Install.',
						'judela-content-blocks'
					),
				},
			],
		],
	],
	[
		ITEM,
		{
			question: __( 'Can I use it on several sites?', 'judela-content-blocks' ),
			category: __( 'License', 'judela-content-blocks' ),
		},
		[
			[
				'core/paragraph',
				{
					content: __(
						'Yes, depending on the license you choose.',
						'judela-content-blocks'
					),
				},
			],
		],
	],
];

export default function Edit( { attributes, setAttributes } ) {
	const {
		showSearch,
		searchPlaceholder = __( 'Search a question…', 'judela-content-blocks' ),
		showFilters,
		allLabel = __( 'All', 'judela-content-blocks' ),
		singleOpen,
		openFirst,
		schema,
		emptyText = __( 'No question matches your search.', 'judela-content-blocks' ),
		style,
		accent,
	} = attributes;

	const blockProps = useBlockProps( {
		className: `mb-faq mb-faq--${ style } mb-accent--${ accent }`,
	} );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'mb-faq__list' },
		{ allowedBlocks: [ ITEM ], template: TEMPLATE }
	);

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Search and filters', 'judela-content-blocks' ) }>
					<ToggleControl
						label={ __( 'Search field', 'judela-content-blocks' ) }
						checked={ showSearch }
						onChange={ ( v ) => setAttributes( { showSearch: v } ) }
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __( 'Category filters', 'judela-content-blocks' ) }
						help={ __(
							'Shown as soon as at least two categories are used (“Category” setting of each question).',
							'judela-content-blocks'
						) }
						checked={ showFilters }
						onChange={ ( v ) =>
							setAttributes( { showFilters: v } )
						}
						__nextHasNoMarginBottom
					/>
					<TextControl
						label={ __( '“All categories” label', 'judela-content-blocks' ) }
						value={ allLabel }
						onChange={ ( v ) => setAttributes( { allLabel: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<TextControl
						label={ __( 'No results message', 'judela-content-blocks' ) }
						value={ emptyText }
						onChange={ ( v ) => setAttributes( { emptyText: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
				</PanelBody>

				<PanelBody title={ __( 'Behavior', 'judela-content-blocks' ) }>
					<ToggleControl
						label={ __(
							'Only one question open at a time',
							'judela-content-blocks'
						) }
						checked={ singleOpen }
						onChange={ ( v ) => setAttributes( { singleOpen: v } ) }
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __(
							'Open the first question',
							'judela-content-blocks'
						) }
						checked={ openFirst }
						onChange={ ( v ) => setAttributes( { openFirst: v } ) }
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __(
							'FAQ structured data (schema.org)',
							'judela-content-blocks'
						) }
						help={ __(
							'Only one FAQ per page outputs it. Google now shows these rich results only for some official sites, but they remain useful for search engines and AI assistants.',
							'judela-content-blocks'
						) }
						checked={ schema }
						onChange={ ( v ) => setAttributes( { schema: v } ) }
						__nextHasNoMarginBottom
					/>
				</PanelBody>

				<PanelBody
					title={ __( 'Appearance', 'judela-content-blocks' ) }
					initialOpen={ false }
				>
					<SelectControl
						label={ __( 'Style', 'judela-content-blocks' ) }
						value={ style }
						options={ [
							{
								label: __( 'Cards', 'judela-content-blocks' ),
								value: 'cards',
							},
							{
								label: __( 'Minimal (lines)', 'judela-content-blocks' ),
								value: 'minimal',
							},
						] }
						onChange={ ( v ) => setAttributes( { style: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<SelectControl
						label={ __( 'Accent color', 'judela-content-blocks' ) }
						value={ accent }
						options={ ACCENTS }
						onChange={ ( v ) => setAttributes( { accent: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				{ ( showSearch || showFilters ) && (
					<div className="mb-faq__tools">
						{ showSearch && (
							<div className="mb-faq__search">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									aria-hidden="true"
								>
									<circle cx="11" cy="11" r="7" />
									<path d="M20 20l-3.5-3.5" />
								</svg>
								<RichText
									tagName="div"
									className="mb-faq__search-placeholder"
									value={ searchPlaceholder }
									onChange={ ( v ) =>
										setAttributes( {
											searchPlaceholder: v,
										} )
									}
									allowedFormats={ [] }
									placeholder={ __(
										'Search placeholder text',
										'judela-content-blocks'
									) }
									style={ {
										padding:
											'0.95rem 1.2rem 0.95rem 3.1rem',
										border: '1px solid var(--mb-line)',
										borderRadius: 999,
										background: 'var(--mb-surface)',
										color: 'var(--mb-muted)',
									} }
								/>
							</div>
						) }
					</div>
				) }
				<div { ...innerBlocksProps } />
			</div>
		</>
	);
}
