/**
 * Before / After — interface d'édition.
 * Glisser le curseur dans l'éditeur règle directement la position initiale.
 */
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	MediaPlaceholder,
	MediaUpload,
	MediaUploadCheck,
	BlockIcon,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	TextControl,
	RangeControl,
	Button,
} from '@wordpress/components';

const RATIOS = [
	{ label: '16:9', value: '16/9' },
	{ label: '3:2', value: '3/2' },
	{ label: '4:3', value: '4/3' },
	{ label: __( 'Square', 'judela-content-blocks' ), value: '1/1' },
	{ label: __( 'Image height', 'judela-content-blocks' ), value: 'auto' },
];

const pick = ( media ) => ( {
	id: media?.id || 0,
	url: media?.sizes?.large?.url || media?.url || '',
	alt: media?.alt || '',
} );

export default function Edit( { attributes, setAttributes } ) {
	const {
		beforeId,
		beforeUrl,
		beforeAlt,
		afterId,
		afterUrl,
		afterAlt,
		beforeLabel = __( 'Before', 'judela-content-blocks' ),
		afterLabel = __( 'After', 'judela-content-blocks' ),
		showLabels,
		orientation,
		start,
		ratio,
		handle,
		followPointer,
	} = attributes;

	const vertical = orientation === 'vertical';

	const setBefore = ( m ) => {
		const v = pick( m );
		setAttributes( { beforeId: v.id, beforeUrl: v.url, beforeAlt: v.alt } );
	};
	const setAfter = ( m ) => {
		const v = pick( m );
		setAttributes( { afterId: v.id, afterUrl: v.url, afterAlt: v.alt } );
	};

	const style = { '--mb-pos': `${ start }%` };
	if ( ratio !== 'auto' ) {
		style.aspectRatio = ratio.replace( '/', ' / ' );
	}

	const hasImages = !! ( beforeUrl && afterUrl );

	const blockProps = useBlockProps(
		hasImages
			? {
					className: [
						'mb-ba',
						`mb-ba--${ vertical ? 'vertical' : 'horizontal' }`,
						`mb-ba--handle-${ handle }`,
						ratio === 'auto' ? 'mb-ba--ratio-auto' : '',
					]
						.filter( Boolean )
						.join( ' ' ),
					style,
			  }
			: {}
	);

	const inspector = (
		<InspectorControls>
			<PanelBody title={ __( 'Images', 'judela-content-blocks' ) }>
				<MediaUploadCheck>
					<div className="mb-ba-inspector__thumbs">
						{ [
							[
								__( 'Before', 'judela-content-blocks' ),
								beforeId,
								beforeUrl,
								setBefore,
							],
							[
								__( 'After', 'judela-content-blocks' ),
								afterId,
								afterUrl,
								setAfter,
							],
						].map( ( [ label, id, url, onSelect ] ) => (
							<div key={ label }>
								<span>{ label }</span>
								{ url && <img src={ url } alt="" /> }
								<MediaUpload
									onSelect={ onSelect }
									allowedTypes={ [ 'image' ] }
									value={ id }
									render={ ( { open } ) => (
										<Button
											variant="secondary"
											size="small"
											onClick={ open }
										>
											{ url
												? __(
														'Replace',
														'judela-content-blocks'
												  )
												: __(
														'Choose',
														'judela-content-blocks'
												  ) }
										</Button>
									) }
								/>
							</div>
						) ) }
					</div>
				</MediaUploadCheck>
				<TextControl
					label={ __( 'Alternative text — before', 'judela-content-blocks' ) }
					value={ beforeAlt }
					onChange={ ( v ) => setAttributes( { beforeAlt: v } ) }
					__nextHasNoMarginBottom
					__next40pxDefaultSize
				/>
				<div style={ { height: 12 } } />
				<TextControl
					label={ __( 'Alternative text — after', 'judela-content-blocks' ) }
					value={ afterAlt }
					onChange={ ( v ) => setAttributes( { afterAlt: v } ) }
					__nextHasNoMarginBottom
					__next40pxDefaultSize
				/>
			</PanelBody>

			<PanelBody title={ __( 'Layout', 'judela-content-blocks' ) }>
				<SelectControl
					label={ __( 'Slider orientation', 'judela-content-blocks' ) }
					value={ orientation }
					options={ [
						{
							label: __(
								'Horizontal (left / right)',
								'judela-content-blocks'
							),
							value: 'horizontal',
						},
						{
							label: __(
								'Vertical (top / bottom)',
								'judela-content-blocks'
							),
							value: 'vertical',
						},
					] }
					onChange={ ( v ) => setAttributes( { orientation: v } ) }
					__nextHasNoMarginBottom
					__next40pxDefaultSize
				/>
				<div style={ { height: 12 } } />
				<SelectControl
					label={ __( 'Aspect ratio', 'judela-content-blocks' ) }
					value={ ratio }
					options={ RATIOS }
					onChange={ ( v ) => setAttributes( { ratio: v } ) }
					__nextHasNoMarginBottom
					__next40pxDefaultSize
				/>
				<div style={ { height: 12 } } />
				<RangeControl
					label={ __( 'Starting position (%)', 'judela-content-blocks' ) }
					help={ __(
						'Tip: you can also drag the handle directly in the preview.',
						'judela-content-blocks'
					) }
					value={ start }
					min={ 0 }
					max={ 100 }
					onChange={ ( v ) => setAttributes( { start: v ?? 50 } ) }
					__nextHasNoMarginBottom
					__next40pxDefaultSize
				/>
			</PanelBody>

			<PanelBody
				title={ __( 'Labels', 'judela-content-blocks' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show labels', 'judela-content-blocks' ) }
					checked={ showLabels }
					onChange={ ( v ) => setAttributes( { showLabels: v } ) }
					__nextHasNoMarginBottom
				/>
				<TextControl
					label={ __( 'Before label', 'judela-content-blocks' ) }
					value={ beforeLabel }
					onChange={ ( v ) => setAttributes( { beforeLabel: v } ) }
					__nextHasNoMarginBottom
					__next40pxDefaultSize
				/>
				<div style={ { height: 12 } } />
				<TextControl
					label={ __( 'After label', 'judela-content-blocks' ) }
					value={ afterLabel }
					onChange={ ( v ) => setAttributes( { afterLabel: v } ) }
					__nextHasNoMarginBottom
					__next40pxDefaultSize
				/>
			</PanelBody>

			<PanelBody
				title={ __( 'Interaction', 'judela-content-blocks' ) }
				initialOpen={ false }
			>
				<SelectControl
					label={ __( 'Handle style', 'judela-content-blocks' ) }
					value={ handle }
					options={ [
						{
							label: __( 'Circle with arrows', 'judela-content-blocks' ),
							value: 'circle',
						},
						{
							label: __( 'Subtle line', 'judela-content-blocks' ),
							value: 'line',
						},
					] }
					onChange={ ( v ) => setAttributes( { handle: v } ) }
					__nextHasNoMarginBottom
					__next40pxDefaultSize
				/>
				<div style={ { height: 12 } } />
				<ToggleControl
					label={ __( 'Follow the mouse on hover', 'judela-content-blocks' ) }
					help={ __(
						'On desktop, the slider follows the mouse without clicking. Touch and keyboard still work.',
						'judela-content-blocks'
					) }
					checked={ followPointer }
					onChange={ ( v ) => setAttributes( { followPointer: v } ) }
					__nextHasNoMarginBottom
				/>
			</PanelBody>
		</InspectorControls>
	);

	if ( ! hasImages ) {
		return (
			<>
				{ inspector }
				<div { ...blockProps }>
					<div className="mb-ba-placeholders">
						{ ! beforeUrl && (
							<MediaPlaceholder
								icon={ <BlockIcon icon="format-image" /> }
								labels={ {
									title: __(
										'“Before” image',
										'judela-content-blocks'
									),
									instructions: __(
										'Upload or choose the original image.',
										'judela-content-blocks'
									),
								} }
								accept="image/*"
								allowedTypes={ [ 'image' ] }
								onSelect={ setBefore }
							/>
						) }
						{ ! afterUrl && (
							<MediaPlaceholder
								icon={ <BlockIcon icon="format-image" /> }
								labels={ {
									title: __(
										'“After” image',
										'judela-content-blocks'
									),
									instructions: __(
										'Same framing, ideally the same dimensions.',
										'judela-content-blocks'
									),
								} }
								accept="image/*"
								allowedTypes={ [ 'image' ] }
								onSelect={ setAfter }
							/>
						) }
					</div>
				</div>
			</>
		);
	}

	return (
		<>
			{ inspector }
			<div { ...blockProps }>
				<img
					className="mb-ba__img mb-ba__img--after"
					src={ afterUrl }
					alt={ afterAlt }
				/>
				<div className="mb-ba__before">
					<img
						className="mb-ba__img mb-ba__img--before"
						src={ beforeUrl }
						alt={ beforeAlt }
					/>
				</div>
				{ showLabels && beforeLabel && (
					<span className="mb-ba__label mb-ba__label--before">
						{ beforeLabel }
					</span>
				) }
				{ showLabels && afterLabel && (
					<span className="mb-ba__label mb-ba__label--after">
						{ afterLabel }
					</span>
				) }
				<input
					className="mb-ba__range"
					type="range"
					min="0"
					max="100"
					step="1"
					value={ start }
					aria-label={ __(
						'Starting position of the slider',
						'judela-content-blocks'
					) }
					onChange={ ( e ) =>
						setAttributes( { start: Number( e.target.value ) } )
					}
				/>
				<div className="mb-ba__handle" aria-hidden="true">
					<span className="mb-ba__knob">
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2.2"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<path
								d={
									vertical
										? 'M8 9l4-4 4 4M8 15l4 4 4-4'
										: 'M9 8l-4 4 4 4M15 8l4 4-4 4'
								}
							/>
						</svg>
					</span>
				</div>
			</div>
		</>
	);
}
