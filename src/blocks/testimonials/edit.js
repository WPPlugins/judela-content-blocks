/**
 * Avis clients — interface d'édition (tout se modifie directement dans la page).
 */
import { __, sprintf } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	RichText,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	RangeControl,
	Button,
} from '@wordpress/components';

import { ACCENTS } from '../../shared/options';
import {
	ICON_NEXT,
	ICON_PLUS,
	ICON_PREV,
	ICON_TRASH,
} from '../../shared/ui-icons';

const STAR =
	'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z';

const initials = ( name = '' ) =>
	name
		.replace( /<[^>]+>/g, '' )
		.trim()
		.split( /[\s-]+/ )
		.filter( Boolean )
		.slice( 0, 2 )
		.map( ( p ) => p[ 0 ].toUpperCase() )
		.join( '' );

const blank = () => ( {
	quote: '',
	name: '',
	role: '',
	rating: 5,
	avatarId: 0,
	avatarUrl: '',
} );

export default function Edit( { attributes, setAttributes } ) {
	const {
		items,
		layout,
		columns,
		variant,
		showRating,
		showQuoteMark,
		accent,
	} = attributes;

	const blockProps = useBlockProps( {
		className: [
			'mb-testi',
			'mb-testi--grid', // L'éditeur montre toujours la grille (plus simple à modifier).
			`mb-testi--${ variant }`,
			`mb-accent--${ accent }`,
			showQuoteMark ? 'has-quote-mark' : '',
		]
			.filter( Boolean )
			.join( ' ' ),
		style: { '--mb-cols': columns },
	} );

	const update = ( i, patch ) =>
		setAttributes( {
			items: items.map( ( t, j ) =>
				j === i ? { ...t, ...patch } : t
			),
		} );
	const move = ( i, d ) => {
		const next = [ ...items ];
		const [ item ] = next.splice( i, 1 );
		next.splice( i + d, 0, item );
		setAttributes( { items: next } );
	};
	const remove = ( i ) =>
		setAttributes( { items: items.filter( ( _, j ) => j !== i ) } );
	const add = () => setAttributes( { items: [ ...items, blank() ] } );

	if ( ! items.length ) {
		return (
			<div { ...blockProps }>
				<div className="components-placeholder">
					<div className="components-placeholder__label">
						{ __( 'Testimonials', 'judela-content-blocks' ) }
					</div>
					<div className="components-placeholder__instructions">
						{ __(
							'Quotes from your customers, with rating, photo or initials, name and role.',
							'judela-content-blocks'
						) }
					</div>
					<Button
						variant="primary"
						onClick={ () =>
							setAttributes( {
								items: [ blank(), blank(), blank() ],
							} )
						}
					>
						{ __( 'Start with 3 testimonials', 'judela-content-blocks' ) }
					</Button>
				</div>
			</div>
		);
	}

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Layout', 'judela-content-blocks' ) }>
					<SelectControl
						label={ __( 'Display', 'judela-content-blocks' ) }
						value={ layout }
						options={ [
							{
								label: __( 'Grid', 'judela-content-blocks' ),
								value: 'grid',
							},
							{
								label: __(
									'Carousel (native scrolling)',
									'judela-content-blocks'
								),
								value: 'carousel',
							},
						] }
						help={
							layout === 'carousel'
								? __(
										'The carousel is shown as a grid in the editor.',
										'judela-content-blocks'
								  )
								: undefined
						}
						onChange={ ( v ) => setAttributes( { layout: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<RangeControl
						label={
							layout === 'carousel'
								? __( 'Visible testimonials', 'judela-content-blocks' )
								: __( 'Columns', 'judela-content-blocks' )
						}
						value={ columns }
						min={ 1 }
						max={ 4 }
						onChange={ ( v ) =>
							setAttributes( { columns: v ?? 3 } )
						}
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<SelectControl
						label={ __( 'Style', 'judela-content-blocks' ) }
						value={ variant }
						options={ [
							{
								label: __( 'Card', 'judela-content-blocks' ),
								value: 'card',
							},
							{
								label: __( 'Speech bubble', 'judela-content-blocks' ),
								value: 'bubble',
							},
							{
								label: __( 'Minimal', 'judela-content-blocks' ),
								value: 'minimal',
							},
						] }
						onChange={ ( v ) => setAttributes( { variant: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<ToggleControl
						label={ __( 'Show star rating', 'judela-content-blocks' ) }
						checked={ showRating }
						onChange={ ( v ) => setAttributes( { showRating: v } ) }
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __(
							'Decorative quotation mark',
							'judela-content-blocks'
						) }
						checked={ showQuoteMark }
						onChange={ ( v ) =>
							setAttributes( { showQuoteMark: v } )
						}
						__nextHasNoMarginBottom
					/>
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
				<ul className="mb-testi__list">
					{ items.map( ( t, i ) => (
						<li className="mb-testi__item" key={ i }>
							<figure className="mb-testi__card">
								<div className="mb-testi__body">
									{ showRating && (
										<p className="mb-testi__rating">
											{ [ 1, 2, 3, 4, 5 ].map( ( n ) => (
												<button
													type="button"
													key={ n }
													className={ `mb-testi__star mb-testi__star-btn${
														n <= ( t.rating ?? 5 )
															? ' is-on'
															: ''
													}` }
													aria-label={ sprintf(
														/* translators: %d: note. */ __(
															'Rate %d out of 5',
															'judela-content-blocks'
														),
														n
													) }
													onClick={ () =>
														update( i, {
															rating: n,
														} )
													}
												>
													<svg
														viewBox="0 0 24 24"
														aria-hidden="true"
													>
														<path d={ STAR } />
													</svg>
												</button>
											) ) }
										</p>
									) }
									<RichText
										tagName="blockquote"
										className="mb-testi__quote"
										value={ t.quote }
										onChange={ ( v ) =>
											update( i, { quote: v } )
										}
										placeholder={ __(
											'What did this customer say?',
											'judela-content-blocks'
										) }
										allowedFormats={ [
											'core/bold',
											'core/italic',
											'core/link',
										] }
									/>
								</div>
								<figcaption className="mb-testi__author">
									<MediaUploadCheck>
										<MediaUpload
											allowedTypes={ [ 'image' ] }
											value={ t.avatarId }
											onSelect={ ( m ) =>
												update( i, {
													avatarId: m.id,
													avatarUrl:
														m.sizes?.thumbnail
															?.url || m.url,
												} )
											}
											render={ ( { open } ) => (
												<button
													type="button"
													className="mb-testi__avatar-btn"
													onClick={ open }
													aria-label={ __(
														'Choose a photo',
														'judela-content-blocks'
													) }
												>
													{ t.avatarUrl ? (
														<img
															className="mb-testi__avatar"
															src={ t.avatarUrl }
															alt=""
														/>
													) : (
														<span className="mb-testi__avatar mb-testi__avatar--initials">
															{ initials(
																t.name
															) || '+' }
														</span>
													) }
												</button>
											) }
										/>
									</MediaUploadCheck>
									<span className="mb-testi__who">
										<RichText
											tagName="cite"
											className="mb-testi__name"
											value={ t.name }
											onChange={ ( v ) =>
												update( i, { name: v } )
											}
											placeholder={ __(
												'Name',
												'judela-content-blocks'
											) }
											allowedFormats={ [] }
										/>
										<RichText
											tagName="span"
											className="mb-testi__role"
											value={ t.role }
											onChange={ ( v ) =>
												update( i, { role: v } )
											}
											placeholder={ __(
												'Role, company',
												'judela-content-blocks'
											) }
											allowedFormats={ [] }
										/>
									</span>
								</figcaption>
								<div className="mb-testi__tools">
									<Button
										size="small"
										icon={ ICON_PREV }
										label={ __(
											'Move up',
											'judela-content-blocks'
										) }
										disabled={ i === 0 }
										onClick={ () => move( i, -1 ) }
									/>
									<Button
										size="small"
										icon={ ICON_NEXT }
										label={ __(
											'Move down',
											'judela-content-blocks'
										) }
										disabled={ i === items.length - 1 }
										onClick={ () => move( i, 1 ) }
									/>
									{ t.avatarId > 0 && (
										<Button
											size="small"
											variant="link"
											onClick={ () =>
												update( i, {
													avatarId: 0,
													avatarUrl: '',
												} )
											}
										>
											{ __(
												'Remove photo',
												'judela-content-blocks'
											) }
										</Button>
									) }
									<Button
										size="small"
										icon={ ICON_TRASH }
										isDestructive
										label={ __( 'Remove', 'judela-content-blocks' ) }
										onClick={ () => remove( i ) }
										style={ { marginLeft: 'auto' } }
									/>
								</div>
							</figure>
						</li>
					) ) }
				</ul>
				<Button
					className="mb-testi__add"
					variant="secondary"
					icon={ ICON_PLUS }
					onClick={ add }
				>
					{ __( 'Add a testimonial', 'judela-content-blocks' ) }
				</Button>
			</div>
		</>
	);
}
