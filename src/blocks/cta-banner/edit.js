/**
 * Bannière d'appel à l'action — interface d'édition.
 * Textes édités sur place ; boutons = blocs natifs (core/buttons).
 */
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	useInnerBlocksProps,
	InspectorControls,
	BlockControls,
	RichText,
	MediaUpload,
	MediaUploadCheck,
	MediaReplaceFlow,
	MediaPlaceholder,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	TextareaControl,
	ToolbarGroup,
	Button,
} from '@wordpress/components';

import { ACCENTS } from '../../shared/options';

const INLINE = [ 'core/bold', 'core/italic', 'core/link', 'core/text-color' ];

const BUTTONS_TEMPLATE = [
	[
		'core/buttons',
		{},
		[
			[ 'core/button', { text: __( 'Get started', 'judela-content-blocks' ) } ],
			[
				'core/button',
				{
					text: __( 'Learn more', 'judela-content-blocks' ),
					className: 'is-style-outline',
				},
			],
		],
	],
];

export default function Edit( { attributes, setAttributes } ) {
	const {
		layout,
		variant,
		accent,
		kicker,
		title,
		titleTag,
		text,
		note,
		mediaId,
		mediaUrl,
		mediaAlt,
		mediaPosition,
		decor,
	} = attributes;

	const showMedia = layout === 'media';

	const blockProps = useBlockProps( {
		className: [
			'mb-cta',
			`mb-cta--${ layout }`,
			`mb-cta--${ variant }`,
			`mb-accent--${ accent }`,
			showMedia && mediaPosition === 'left' ? 'is-media-left' : '',
			showMedia ? 'has-media' : '',
			decor ? 'has-decor' : '',
		]
			.filter( Boolean )
			.join( ' ' ),
	} );

	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'mb-cta__buttons' },
		{
			allowedBlocks: [ 'core/buttons' ],
			template: BUTTONS_TEMPLATE,
			templateLock: false,
			renderAppender: false,
		}
	);

	const onSelectMedia = ( media ) =>
		setAttributes( {
			mediaId: media?.id || 0,
			mediaUrl: media?.sizes?.large?.url || media?.url || '',
			mediaAlt: media?.alt || '',
		} );
	const removeMedia = () =>
		setAttributes( { mediaId: 0, mediaUrl: '', mediaAlt: '' } );

	return (
		<>
			{ showMedia && mediaUrl && (
				<BlockControls group="other">
					<ToolbarGroup>
						<MediaReplaceFlow
							mediaId={ mediaId }
							mediaURL={ mediaUrl }
							allowedTypes={ [ 'image' ] }
							accept="image/*"
							onSelect={ onSelectMedia }
							name={ __( 'Replace', 'judela-content-blocks' ) }
						/>
					</ToolbarGroup>
				</BlockControls>
			) }

			<InspectorControls>
				<PanelBody title={ __( 'Layout', 'judela-content-blocks' ) }>
					<SelectControl
						label={ __( 'Layout', 'judela-content-blocks' ) }
						value={ layout }
						options={ [
							{
								label: __( 'Centered', 'judela-content-blocks' ),
								value: 'center',
							},
							{
								label: __(
									'Split (text left, buttons right)',
									'judela-content-blocks'
								),
								value: 'split',
							},
							{
								label: __( 'With an image', 'judela-content-blocks' ),
								value: 'media',
							},
						] }
						onChange={ ( v ) => setAttributes( { layout: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<SelectControl
						label={ __( 'Background', 'judela-content-blocks' ) }
						value={ variant }
						options={ [
							{
								label: __( 'Gradient', 'judela-content-blocks' ),
								value: 'gradient',
							},
							{
								label: __( 'Dark', 'judela-content-blocks' ),
								value: 'dark',
							},
							{
								label: __( 'Soft', 'judela-content-blocks' ),
								value: 'soft',
							},
							{
								label: __( 'Light (border)', 'judela-content-blocks' ),
								value: 'light',
							},
						] }
						onChange={ ( v ) => setAttributes( { variant: v } ) }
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
					<div style={ { height: 12 } } />
					<SelectControl
						label={ __( 'Title tag (SEO)', 'judela-content-blocks' ) }
						value={ titleTag }
						options={ [
							{ label: 'H2', value: 'h2' },
							{ label: 'H3', value: 'h3' },
							{
								label: __( 'Paragraph', 'judela-content-blocks' ),
								value: 'p',
							},
						] }
						onChange={ ( v ) => setAttributes( { titleTag: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<ToggleControl
						label={ __(
							'Light glows in the background',
							'judela-content-blocks'
						) }
						checked={ decor }
						onChange={ ( v ) => setAttributes( { decor: v } ) }
						__nextHasNoMarginBottom
					/>
				</PanelBody>

				{ showMedia && (
					<PanelBody title={ __( 'Image', 'judela-content-blocks' ) }>
						<MediaUploadCheck>
							<MediaUpload
								onSelect={ onSelectMedia }
								allowedTypes={ [ 'image' ] }
								value={ mediaId }
								render={ ( { open } ) => (
									<Button
										variant="secondary"
										onClick={ open }
									>
										{ mediaUrl
											? __(
													'Replace image',
													'judela-content-blocks'
											  )
											: __(
													'Choose an image',
													'judela-content-blocks'
											  ) }
									</Button>
								) }
							/>
							{ mediaUrl && (
								<Button
									variant="link"
									isDestructive
									onClick={ removeMedia }
									style={ { marginLeft: 8 } }
								>
									{ __( 'Remove', 'judela-content-blocks' ) }
								</Button>
							) }
						</MediaUploadCheck>
						<div style={ { height: 12 } } />
						<SelectControl
							label={ __( 'Image position', 'judela-content-blocks' ) }
							value={ mediaPosition }
							options={ [
								{
									label: __( 'Right', 'judela-content-blocks' ),
									value: 'right',
								},
								{
									label: __( 'Left', 'judela-content-blocks' ),
									value: 'left',
								},
							] }
							onChange={ ( v ) =>
								setAttributes( { mediaPosition: v } )
							}
							__nextHasNoMarginBottom
							__next40pxDefaultSize
						/>
						{ mediaUrl && (
							<>
								<div style={ { height: 12 } } />
								<TextareaControl
									label={ __(
										'Alternative text',
										'judela-content-blocks'
									) }
									help={ __(
										'Describe the image for screen readers. Leave empty if it is decorative.',
										'judela-content-blocks'
									) }
									value={ mediaAlt }
									onChange={ ( v ) =>
										setAttributes( { mediaAlt: v } )
									}
									__nextHasNoMarginBottom
								/>
							</>
						) }
					</PanelBody>
				) }
			</InspectorControls>

			<div { ...blockProps }>
				{ showMedia && (
					<div className="mb-cta__media">
						{ mediaUrl ? (
							<img
								className="mb-cta__img"
								src={ mediaUrl }
								alt={ mediaAlt }
							/>
						) : (
							<MediaPlaceholder
								icon="format-image"
								labels={ {
									title: __( 'Image', 'judela-content-blocks' ),
									instructions: __(
										'Product screenshot, illustration or photo.',
										'judela-content-blocks'
									),
								} }
								allowedTypes={ [ 'image' ] }
								accept="image/*"
								onSelect={ onSelectMedia }
							/>
						) }
					</div>
				) }
				<div className="mb-cta__main">
					<div className="mb-cta__body">
						<RichText
							tagName="p"
							className="mb-cta__kicker"
							value={ kicker }
							onChange={ ( v ) => setAttributes( { kicker: v } ) }
							placeholder={ __(
								'Kicker (optional)',
								'judela-content-blocks'
							) }
							allowedFormats={ INLINE }
							disableLineBreaks
						/>
						<RichText
							tagName={ titleTag }
							className="mb-cta__title"
							value={ title }
							onChange={ ( v ) => setAttributes( { title: v } ) }
							placeholder={ __(
								'A title that makes people act',
								'judela-content-blocks'
							) }
							allowedFormats={ INLINE }
						/>
						<RichText
							tagName="p"
							className="mb-cta__text"
							value={ text }
							onChange={ ( v ) => setAttributes( { text: v } ) }
							placeholder={ __(
								'One or two sentences: the benefit for the visitor.',
								'judela-content-blocks'
							) }
							allowedFormats={ INLINE }
						/>
					</div>
					<div className="mb-cta__actions">
						<div { ...innerBlocksProps } />
						<RichText
							tagName="p"
							className="mb-cta__note"
							value={ note }
							onChange={ ( v ) => setAttributes( { note: v } ) }
							placeholder={ __(
								'Reassurance (optional): no credit card · cancel anytime',
								'judela-content-blocks'
							) }
							allowedFormats={ INLINE }
							disableLineBreaks
						/>
					</div>
				</div>
			</div>
		</>
	);
}
