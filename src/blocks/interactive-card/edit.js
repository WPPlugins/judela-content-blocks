/**
 * Interactive Card — interface d'édition.
 * Le markup reproduit celui de render.php pour un aperçu fidèle.
 */
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import {
	useBlockProps,
	RichText,
	InspectorControls,
	BlockControls,
	MediaUpload,
	MediaUploadCheck,
	MediaReplaceFlow,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	TextControl,
	TextareaControl,
	Button,
	ToolbarGroup,
	ToolbarButton,
} from '@wordpress/components';

import { Icon, ICON_OPTIONS } from '../../shared/icons';

const VARIANTS = [
	{ label: __( 'Classic', 'judela-content-blocks' ), value: 'classic' },
	{ label: __( 'Frosted glass', 'judela-content-blocks' ), value: 'glass' },
	{ label: __( 'Overlay', 'judela-content-blocks' ), value: 'overlay' },
	{ label: __( '3D flip', 'judela-content-blocks' ), value: 'flip' },
	{ label: __( 'Horizontal', 'judela-content-blocks' ), value: 'horizontal' },
	{ label: __( 'Expandable', 'judela-content-blocks' ), value: 'expandable' },
];

const ACCENTS = [
	{ label: __( 'Royal (blue → indigo)', 'judela-content-blocks' ), value: 'royal' },
	{ label: __( 'Violet', 'judela-content-blocks' ), value: 'violet' },
	{ label: __( 'Ocean (blue → cyan)', 'judela-content-blocks' ), value: 'ocean' },
	{ label: __( 'Sunset', 'judela-content-blocks' ), value: 'sunset' },
	{ label: __( 'Monochrome', 'judela-content-blocks' ), value: 'mono' },
];

const HOVERS = [
	{ label: __( 'Lift', 'judela-content-blocks' ), value: 'lift' },
	{ label: __( 'Glow', 'judela-content-blocks' ), value: 'glow' },
	{ label: __( 'Image zoom', 'judela-content-blocks' ), value: 'zoom' },
	{ label: __( 'None', 'judela-content-blocks' ), value: 'none' },
];

const TITLE_TAGS = [
	{ label: 'H2', value: 'h2' },
	{ label: 'H3', value: 'h3' },
	{ label: 'H4', value: 'h4' },
	{ label: __( 'Paragraph', 'judela-content-blocks' ), value: 'p' },
];

const ArrowIcon = () => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
		focusable="false"
	>
		<path d="M5 12h14M13 6l6 6-6 6" />
	</svg>
);

export default function Edit( { attributes, setAttributes, isSelected } ) {
	const {
		variant,
		accent,
		hover,
		icon,
		mediaId,
		mediaUrl,
		mediaAlt,
		badge,
		kicker,
		title,
		titleTag,
		text,
		ctaText,
		url,
		opensInNewTab,
		linkWholeCard,
		backTitle,
		backText,
		moreLabel = __( 'Learn more', 'judela-content-blocks' ),
		moreText,
	} = attributes;

	const [ showBack, setShowBack ] = useState( false );
	const isFlip = variant === 'flip';

	const blockProps = useBlockProps( {
		className: [
			'mb-card',
			`mb-card--${ variant }`,
			`mb-accent--${ accent }`,
			`mb-hover--${ hover }`,
			mediaUrl ? 'has-media' : '',
			isFlip && showBack ? 'is-flipped' : '',
		]
			.filter( Boolean )
			.join( ' ' ),
	} );

	const onSelectMedia = ( media ) =>
		setAttributes( {
			mediaId: media?.id || 0,
			mediaUrl: media?.sizes?.large?.url || media?.url || '',
			mediaAlt: media?.alt || '',
		} );

	const removeMedia = () =>
		setAttributes( { mediaId: 0, mediaUrl: '', mediaAlt: '' } );

	const showIcon = icon && ( ! mediaUrl || variant === 'glass' );

	/* ---------- Morceaux de l'aperçu ---------- */
	const media = mediaUrl ? (
		<div className="mb-card__media">
			<img className="mb-card__img" src={ mediaUrl } alt={ mediaAlt } />
		</div>
	) : null;

	const front = (
		<>
			{ ( badge || isSelected ) && (
				<RichText
					tagName="span"
					className="mb-card__badge"
					value={ badge }
					onChange={ ( v ) => setAttributes( { badge: v } ) }
					placeholder={ __( 'Badge', 'judela-content-blocks' ) }
					allowedFormats={ [] }
					style={ badge ? undefined : { opacity: 0.4 } }
				/>
			) }
			{ showIcon && (
				<span className="mb-card__icon">
					<Icon name={ icon } />
				</span>
			) }
			<RichText
				tagName="p"
				className="mb-card__kicker"
				value={ kicker }
				onChange={ ( v ) => setAttributes( { kicker: v } ) }
				placeholder={ __( 'Kicker', 'judela-content-blocks' ) }
				allowedFormats={ [] }
			/>
			<RichText
				tagName={ titleTag }
				className="mb-card__title"
				value={ title }
				onChange={ ( v ) => setAttributes( { title: v } ) }
				placeholder={ __( 'Card title', 'judela-content-blocks' ) }
				allowedFormats={ [ 'core/bold', 'core/italic' ] }
			/>
			<RichText
				tagName="p"
				className="mb-card__text"
				value={ text }
				onChange={ ( v ) => setAttributes( { text: v } ) }
				placeholder={ __( 'Short description…', 'judela-content-blocks' ) }
			/>
		</>
	);

	const cta = (
		<span className="mb-card__cta">
			<RichText
				tagName="span"
				value={ ctaText }
				onChange={ ( v ) => setAttributes( { ctaText: v } ) }
				placeholder={ __( 'Button', 'judela-content-blocks' ) }
				allowedFormats={ [] }
			/>
			<ArrowIcon />
		</span>
	);

	let preview;
	if ( isFlip ) {
		preview = (
			<div className="mb-card__flip">
				<div className="mb-card__face mb-card__face--front">
					{ media }
					<div className="mb-card__body">
						{ front }
						<span className="mb-card__hint" aria-hidden="true">
							↻
						</span>
					</div>
				</div>
				<div className="mb-card__face mb-card__face--back">
					<div className="mb-card__body">
						<RichText
							tagName={ titleTag }
							className="mb-card__title"
							value={ backTitle }
							onChange={ ( v ) =>
								setAttributes( { backTitle: v } )
							}
							placeholder={ __( 'Back title', 'judela-content-blocks' ) }
						/>
						<RichText
							tagName="p"
							className="mb-card__text"
							value={ backText }
							onChange={ ( v ) =>
								setAttributes( { backText: v } )
							}
							placeholder={ __( 'Back text…', 'judela-content-blocks' ) }
						/>
						{ cta }
					</div>
				</div>
			</div>
		);
	} else {
		preview = (
			<>
				{ media }
				<div className="mb-card__body">
					{ front }
					{ variant === 'expandable' && (
						<div className="mb-card__more mb-card__more--editor">
							<RichText
								tagName="div"
								className="mb-card__more-label"
								value={ moreLabel }
								onChange={ ( v ) =>
									setAttributes( { moreLabel: v } )
								}
								placeholder={ __(
									'Toggle label',
									'judela-content-blocks'
								) }
								allowedFormats={ [] }
								style={ {
									color: 'var(--mb-accent)',
									fontWeight: 700,
									fontSize: '0.9em',
								} }
							/>
							<RichText
								tagName="p"
								value={ moreText }
								onChange={ ( v ) =>
									setAttributes( { moreText: v } )
								}
								placeholder={ __(
									'Collapsed content (shown on click)…',
									'judela-content-blocks'
								) }
							/>
						</div>
					) }
					{ cta }
				</div>
			</>
		);
	}

	return (
		<>
			<BlockControls>
				{ isFlip && (
					<ToolbarGroup>
						<ToolbarButton
							icon="image-rotate"
							label={
								showBack
									? __(
											'Show the front side',
											'judela-content-blocks'
									  )
									: __( 'Show the back side', 'judela-content-blocks' )
							}
							isPressed={ showBack }
							onClick={ () => setShowBack( ! showBack ) }
						>
							{ showBack
								? __( 'Front side', 'judela-content-blocks' )
								: __( 'Back side', 'judela-content-blocks' ) }
						</ToolbarButton>
					</ToolbarGroup>
				) }
				{ mediaUrl && (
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
				) }
			</BlockControls>

			<InspectorControls>
				<PanelBody title={ __( 'Appearance', 'judela-content-blocks' ) }>
					<SelectControl
						label={ __( 'Variant', 'judela-content-blocks' ) }
						value={ variant }
						options={ VARIANTS }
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
						options={ TITLE_TAGS }
						onChange={ ( v ) => setAttributes( { titleTag: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
				</PanelBody>

				<PanelBody
					title={ __( 'Image and icon', 'judela-content-blocks' ) }
					initialOpen={ false }
				>
					<MediaUploadCheck>
						<div className="mb-card-inspector__media">
							{ mediaUrl && <img src={ mediaUrl } alt="" /> }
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
						</div>
					</MediaUploadCheck>
					{ mediaUrl && (
						<TextareaControl
							label={ __( 'Alternative text', 'judela-content-blocks' ) }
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
					) }
					<div style={ { height: 12 } } />
					<SelectControl
						label={ __( 'Icon', 'judela-content-blocks' ) }
						help={ __(
							'Shown when the card has no image (and always in the glass variant).',
							'judela-content-blocks'
						) }
						value={ icon }
						options={ ICON_OPTIONS }
						onChange={ ( v ) => setAttributes( { icon: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
				</PanelBody>

				<PanelBody
					title={ __( 'Link', 'judela-content-blocks' ) }
					initialOpen={ false }
				>
					<TextControl
						label={ __( 'Address (URL)', 'judela-content-blocks' ) }
						type="url"
						value={ url }
						placeholder="https://"
						onChange={ ( v ) => setAttributes( { url: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<ToggleControl
						label={ __( 'Open in a new tab', 'judela-content-blocks' ) }
						checked={ opensInNewTab }
						onChange={ ( v ) =>
							setAttributes( { opensInNewTab: v } )
						}
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __(
							'Make the whole card clickable',
							'judela-content-blocks'
						) }
						help={
							isFlip || variant === 'expandable'
								? __(
										'Not available for this variant (it has its own interaction).',
										'judela-content-blocks'
								  )
								: undefined
						}
						checked={ linkWholeCard }
						disabled={ isFlip || variant === 'expandable' }
						onChange={ ( v ) =>
							setAttributes( { linkWholeCard: v } )
						}
						__nextHasNoMarginBottom
					/>
				</PanelBody>

				<PanelBody
					title={ __( 'Interaction', 'judela-content-blocks' ) }
					initialOpen={ false }
				>
					<SelectControl
						label={ __( 'Hover effect', 'judela-content-blocks' ) }
						value={ hover }
						options={ HOVERS }
						onChange={ ( v ) => setAttributes( { hover: v } ) }
						help={ __(
							'Effects are disabled for visitors who asked for reduced motion.',
							'judela-content-blocks'
						) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>{ preview }</div>
		</>
	);
}
