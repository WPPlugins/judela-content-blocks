/**
 * Logo Showcase — interface d'édition.
 */
import { __, sprintf } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	BlockControls,
	MediaPlaceholder,
	MediaUpload,
	MediaUploadCheck,
	RichText,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	TextControl,
	RangeControl,
	Button,
	ToolbarGroup,
	ToolbarButton,
} from '@wordpress/components';

const fromMedia = ( list, previous = [] ) =>
	list.map( ( m ) => {
		const old = previous.find( ( l ) => l.id === m.id );
		return {
			id: m.id,
			url: m.sizes?.medium?.url || m.url,
			alt: old?.alt || m.alt || m.title || '',
			link: old?.link || '',
		};
	} );

export default function Edit( { attributes, setAttributes } ) {
	const {
		logos,
		layout,
		columns,
		logoHeight,
		gap,
		grayscale,
		tiles,
		speed,
		direction,
		pauseOnHover,
		fadeEdges,
		newTab,
		label = __( 'Trusted by', 'judela-content-blocks' ),
	} = attributes;

	const marquee = layout !== 'grid';

	const blockProps = useBlockProps( {
		className: [
			'mb-logos',
			`mb-logos--${ marquee ? 'marquee' : 'grid' }`,
			grayscale ? 'is-grayscale' : '',
			tiles ? 'has-tiles' : '',
		]
			.filter( Boolean )
			.join( ' ' ),
		style: {
			'--mb-logo-h': `${ logoHeight }px`,
			'--mb-logo-gap': `${ gap }px`,
			'--mb-cols': columns,
		},
	} );

	const update = ( i, patch ) =>
		setAttributes( {
			logos: logos.map( ( l, j ) =>
				j === i ? { ...l, ...patch } : l
			),
		} );
	const move = ( i, d ) => {
		const next = [ ...logos ];
		const [ item ] = next.splice( i, 1 );
		next.splice( i + d, 0, item );
		setAttributes( { logos: next } );
	};
	const remove = ( i ) =>
		setAttributes( { logos: logos.filter( ( _, j ) => j !== i ) } );

	if ( ! logos.length ) {
		return (
			<div { ...blockProps }>
				<MediaPlaceholder
					icon="images-alt2"
					labels={ {
						title: __( 'Logo Showcase', 'judela-content-blocks' ),
						instructions: __(
							'Select your logos (transparent PNG or JPG). You can add a link and alternative text to each one.',
							'judela-content-blocks'
						),
					} }
					accept="image/*"
					allowedTypes={ [ 'image' ] }
					multiple
					onSelect={ ( list ) =>
						setAttributes( { logos: fromMedia( list ) } )
					}
				/>
			</div>
		);
	}

	const items = logos.map( ( logo, i ) => (
		<li className="mb-logos__item" key={ `${ logo.id }-${ i }` }>
			<img className="mb-logos__img" src={ logo.url } alt={ logo.alt } />
		</li>
	) );

	return (
		<>
			<BlockControls>
				<MediaUploadCheck>
					<ToolbarGroup>
						<MediaUpload
							multiple
							gallery
							allowedTypes={ [ 'image' ] }
							value={ logos
								.map( ( l ) => l.id )
								.filter( Boolean ) }
							onSelect={ ( list ) =>
								setAttributes( {
									logos: fromMedia( list, logos ),
								} )
							}
							render={ ( { open } ) => (
								<ToolbarButton onClick={ open }>
									{ __( 'Edit logos', 'judela-content-blocks' ) }
								</ToolbarButton>
							) }
						/>
					</ToolbarGroup>
				</MediaUploadCheck>
			</BlockControls>

			<InspectorControls>
				<PanelBody title={ __( 'Layout', 'judela-content-blocks' ) }>
					<SelectControl
						label={ __( 'Display', 'judela-content-blocks' ) }
						value={ layout }
						options={ [
							{
								label: __(
									'Scrolling marquee',
									'judela-content-blocks'
								),
								value: 'marquee',
							},
							{
								label: __( 'Grid', 'judela-content-blocks' ),
								value: 'grid',
							},
						] }
						onChange={ ( v ) => setAttributes( { layout: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					{ ! marquee && (
						<RangeControl
							label={ __( 'Maximum columns', 'judela-content-blocks' ) }
							value={ columns }
							min={ 2 }
							max={ 8 }
							onChange={ ( v ) =>
								setAttributes( { columns: v ?? 5 } )
							}
							__nextHasNoMarginBottom
							__next40pxDefaultSize
						/>
					) }
					<RangeControl
						label={ __( 'Logo height (px)', 'judela-content-blocks' ) }
						help={ __(
							'All logos share the same height, so the set stays consistent.',
							'judela-content-blocks'
						) }
						value={ logoHeight }
						min={ 16 }
						max={ 120 }
						onChange={ ( v ) =>
							setAttributes( { logoHeight: v ?? 40 } )
						}
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<RangeControl
						label={ __( 'Spacing (px)', 'judela-content-blocks' ) }
						value={ gap }
						min={ 8 }
						max={ 160 }
						onChange={ ( v ) => setAttributes( { gap: v ?? 56 } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<ToggleControl
						label={ __( 'Logos in tiles', 'judela-content-blocks' ) }
						checked={ tiles }
						onChange={ ( v ) => setAttributes( { tiles: v } ) }
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __(
							'Grayscale (color on hover)',
							'judela-content-blocks'
						) }
						checked={ grayscale }
						onChange={ ( v ) => setAttributes( { grayscale: v } ) }
						__nextHasNoMarginBottom
					/>
				</PanelBody>

				{ marquee && (
					<PanelBody title={ __( 'Scrolling', 'judela-content-blocks' ) }>
						<RangeControl
							label={ __(
								'Loop duration (seconds)',
								'judela-content-blocks'
							) }
							help={ __(
								'The higher the value, the slower the scrolling.',
								'judela-content-blocks'
							) }
							value={ speed }
							min={ 5 }
							max={ 120 }
							onChange={ ( v ) =>
								setAttributes( { speed: v ?? 30 } )
							}
							__nextHasNoMarginBottom
							__next40pxDefaultSize
						/>
						<SelectControl
							label={ __( 'Direction', 'judela-content-blocks' ) }
							value={ direction }
							options={ [
								{
									label: __( 'To the left', 'judela-content-blocks' ),
									value: 'left',
								},
								{
									label: __( 'To the right', 'judela-content-blocks' ),
									value: 'right',
								},
							] }
							onChange={ ( v ) =>
								setAttributes( { direction: v } )
							}
							__nextHasNoMarginBottom
							__next40pxDefaultSize
						/>
						<div style={ { height: 12 } } />
						<ToggleControl
							label={ __(
								'Pause on hover and focus',
								'judela-content-blocks'
							) }
							checked={ pauseOnHover }
							onChange={ ( v ) =>
								setAttributes( { pauseOnHover: v } )
							}
							__nextHasNoMarginBottom
						/>
						<ToggleControl
							label={ __( 'Fade edges', 'judela-content-blocks' ) }
							checked={ fadeEdges }
							onChange={ ( v ) =>
								setAttributes( { fadeEdges: v } )
							}
							help={ __(
								'A pause button is always shown (WCAG 2.2.2 accessibility). Scrolling stops for visitors who prefer reduced motion.',
								'judela-content-blocks'
							) }
							__nextHasNoMarginBottom
						/>
					</PanelBody>
				) }

				<PanelBody
					title={ sprintf(
						/* translators: %d: nombre de logos. */ __(
							'Logos (%d)',
							'judela-content-blocks'
						),
						logos.length
					) }
					initialOpen={ false }
				>
					<ToggleControl
						label={ __(
							'Open links in a new tab',
							'judela-content-blocks'
						) }
						checked={ newTab }
						onChange={ ( v ) => setAttributes( { newTab: v } ) }
						__nextHasNoMarginBottom
					/>
					{ logos.map( ( logo, i ) => (
						<div
							className="mb-logos-inspector__item"
							key={ `${ logo.id }-${ i }` }
						>
							<img src={ logo.url } alt="" />
							<div>
								<TextControl
									label={ __(
										'Name (alternative text)',
										'judela-content-blocks'
									) }
									value={ logo.alt }
									onChange={ ( v ) =>
										update( i, { alt: v } )
									}
									__nextHasNoMarginBottom
									__next40pxDefaultSize
								/>
								<div style={ { height: 8 } } />
								<TextControl
									label={ __(
										'Link (optional)',
										'judela-content-blocks'
									) }
									type="url"
									value={ logo.link }
									placeholder="https://"
									onChange={ ( v ) =>
										update( i, { link: v } )
									}
									__nextHasNoMarginBottom
									__next40pxDefaultSize
								/>
								<div className="mb-logos-inspector__actions">
									<Button
										size="small"
										icon="arrow-up-alt2"
										label={ __(
											'Move up',
											'judela-content-blocks'
										) }
										disabled={ i === 0 }
										onClick={ () => move( i, -1 ) }
									/>
									<Button
										size="small"
										icon="arrow-down-alt2"
										label={ __(
											'Move down',
											'judela-content-blocks'
										) }
										disabled={ i === logos.length - 1 }
										onClick={ () => move( i, 1 ) }
									/>
									<Button
										size="small"
										icon="trash"
										isDestructive
										label={ __( 'Remove', 'judela-content-blocks' ) }
										onClick={ () => remove( i ) }
									/>
								</div>
							</div>
						</div>
					) ) }
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<RichText
					tagName="p"
					className="mb-logos__label"
					value={ label }
					onChange={ ( v ) => setAttributes( { label: v } ) }
					placeholder={ __(
						'Optional title (e.g. “Trusted by”)',
						'judela-content-blocks'
					) }
					allowedFormats={ [] }
				/>
				{ marquee ? (
					<>
						<div className="mb-logos__viewport">
							<ul className="mb-logos__track">{ items }</ul>
						</div>
						<p className="mb-logos__editor-note">
							{ __(
								'Scrolling marquee: the animation is visible on the site, not in the editor.',
								'judela-content-blocks'
							) }
						</p>
					</>
				) : (
					<ul className="mb-logos__grid">{ items }</ul>
				) }
			</div>
		</>
	);
}
