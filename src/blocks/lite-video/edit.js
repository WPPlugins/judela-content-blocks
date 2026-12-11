/**
 * Vidéo légère — interface d'édition.
 */
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	BlockControls,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	TextControl,
	Button,
	Placeholder,
	ToolbarGroup,
	ToolbarButton,
	__experimentalNumberControl as NumberControl, // eslint-disable-line @wordpress/no-unsafe-wp-apis
} from '@wordpress/components';
import { useState, useEffect } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';
import { addQueryArgs } from '@wordpress/url';

import { ACCENTS } from '../../shared/options';
import { ICON_VIDEO } from '../../shared/ui-icons';

/**
 * Même analyse que missing_blocks_video_parse() (PHP).
 *
 * @param {string} url Lien YouTube ou Vimeo.
 * @return {Object|null} Fournisseur et identifiant, ou null.
 */
export const parseVideo = ( url = '' ) => {
	let m = url.match(
		/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i
	);
	if ( m ) {
		return {
			provider: 'youtube',
			id: m[ 1 ],
			vertical: /\/shorts\//i.test( url ),
		};
	}
	m = url.match(
		/vimeo\.com\/(?:video\/|channels\/[^/]+\/|groups\/[^/]+\/videos\/)?(\d{6,12})/i
	);
	if ( m ) {
		return { provider: 'vimeo', id: m[ 1 ], vertical: false };
	}
	return null;
};

const PLAY = (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<path d="M8 5.5v13l11-6.5z" fill="currentColor" />
	</svg>
);

export default function Edit( { attributes, setAttributes } ) {
	const {
		url,
		title,
		posterId,
		posterUrl,
		ratio,
		duration,
		start,
		privacy,
		showTitle,
		playStyle,
		accent,
	} = attributes;
	const video = parseVideo( url );
	const [ draft, setDraft ] = useState( url );
	const [ thumb, setThumb ] = useState( '' );

	// Titre et miniature d'aperçu via le proxy oEmbed de WordPress (éditeur uniquement).
	useEffect( () => {
		setThumb( '' );
		if ( ! video ) {
			return;
		}
		apiFetch( { path: addQueryArgs( '/oembed/1.0/proxy', { url } ) } )
			.then( ( data ) => {
				setThumb( data?.thumbnail_url || '' );
				if ( ! title && data?.title ) {
					setAttributes( { title: data.title } );
				}
			} )
			.catch( () => {
				if ( video.provider === 'youtube' ) {
					setThumb(
						`https://i.ytimg.com/vi/${ video.id }/hqdefault.jpg`
					);
				}
			} );
	}, [ url ] ); // eslint-disable-line react-hooks/exhaustive-deps

	const blockProps = useBlockProps( {
		className: [
			'mb-video',
			`mb-accent--${ accent }`,
			posterUrl || thumb ? '' : 'has-no-poster',
		]
			.filter( Boolean )
			.join( ' ' ),
		style: { '--mb-ratio': ratio },
	} );

	const submit = ( event ) => {
		event.preventDefault();
		const parsed = parseVideo( draft );
		setAttributes( {
			url: draft.trim(),
			...( parsed?.vertical ? { ratio: '9/16' } : {} ),
		} );
	};

	if ( ! video ) {
		return (
			<figure { ...blockProps }>
				<Placeholder
					icon={ ICON_VIDEO }
					label={ __( 'Lite Video', 'judela-content-blocks' ) }
					instructions={ __(
						'Paste a YouTube or Vimeo link. Nothing is loaded from the platform until the visitor clicks play.',
						'judela-content-blocks'
					) }
				>
					<form className="mb-video-url" onSubmit={ submit }>
						<TextControl
							label={ __( 'Video link', 'judela-content-blocks' ) }
							hideLabelFromVision
							type="url"
							value={ draft }
							placeholder="https://www.youtube.com/watch?v=…"
							onChange={ setDraft }
							__nextHasNoMarginBottom
							__next40pxDefaultSize
						/>
						<Button
							variant="primary"
							type="submit"
							__next40pxDefaultSize
						>
							{ __( 'Embed', 'judela-content-blocks' ) }
						</Button>
					</form>
					{ url && (
						<p className="mb-video__error">
							{ __(
								'This link is not a YouTube or Vimeo video.',
								'judela-content-blocks'
							) }
						</p>
					) }
				</Placeholder>
			</figure>
		);
	}

	const poster = posterUrl || thumb;

	return (
		<>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						icon="edit"
						label={ __( 'Change the video', 'judela-content-blocks' ) }
						onClick={ () => {
							setDraft( url );
							setAttributes( { url: '' } );
						} }
					/>
				</ToolbarGroup>
			</BlockControls>

			<InspectorControls>
				<PanelBody title={ __( 'Video', 'judela-content-blocks' ) }>
					<TextControl
						label={ __( 'Title', 'judela-content-blocks' ) }
						help={ __(
							'Read by screen readers and used as the player title.',
							'judela-content-blocks'
						) }
						value={ title }
						onChange={ ( v ) => setAttributes( { title: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<ToggleControl
						label={ __(
							'Show the title on the thumbnail',
							'judela-content-blocks'
						) }
						checked={ showTitle }
						onChange={ ( v ) => setAttributes( { showTitle: v } ) }
						__nextHasNoMarginBottom
					/>
					<SelectControl
						label={ __( 'Format', 'judela-content-blocks' ) }
						value={ ratio }
						options={ [
							{ label: '16:9', value: '16/9' },
							{ label: '21:9', value: '21/9' },
							{ label: '4:3', value: '4/3' },
							{
								label: __( 'Square', 'judela-content-blocks' ),
								value: '1/1',
							},
							{
								label: __(
									'Vertical (Shorts)',
									'judela-content-blocks'
								),
								value: '9/16',
							},
						] }
						onChange={ ( v ) => setAttributes( { ratio: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<TextControl
						label={ __(
							'Duration shown (optional)',
							'judela-content-blocks'
						) }
						value={ duration }
						placeholder="2:45"
						onChange={ ( v ) => setAttributes( { duration: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<NumberControl
						label={ __( 'Start at (seconds)', 'judela-content-blocks' ) }
						min={ 0 }
						value={ start }
						onChange={ ( v ) =>
							setAttributes( {
								start: Math.max( 0, parseInt( v, 10 ) || 0 ),
							} )
						}
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<ToggleControl
						label={ __( 'Privacy-enhanced mode', 'judela-content-blocks' ) }
						help={ __(
							'youtube-nocookie.com and Vimeo “do not track”. In any case, nothing is loaded before the click.',
							'judela-content-blocks'
						) }
						checked={ privacy }
						onChange={ ( v ) => setAttributes( { privacy: v } ) }
						__nextHasNoMarginBottom
					/>
				</PanelBody>
				<PanelBody title={ __( 'Appearance', 'judela-content-blocks' ) }>
					<MediaUploadCheck>
						<MediaUpload
							allowedTypes={ [ 'image' ] }
							value={ posterId }
							onSelect={ ( m ) =>
								setAttributes( {
									posterId: m.id,
									posterUrl: m.sizes?.large?.url || m.url,
								} )
							}
							render={ ( { open } ) => (
								<div
									style={ {
										display: 'flex',
										gap: 8,
										flexWrap: 'wrap',
										marginBottom: 16,
									} }
								>
									<Button
										variant="secondary"
										onClick={ open }
									>
										{ posterId
											? __(
													'Replace the thumbnail',
													'judela-content-blocks'
											  )
											: __(
													'Custom thumbnail',
													'judela-content-blocks'
											  ) }
									</Button>
									{ posterId > 0 && (
										<Button
											variant="link"
											isDestructive
											onClick={ () =>
												setAttributes( {
													posterId: 0,
													posterUrl: '',
												} )
											}
										>
											{ __(
												'Use the video thumbnail',
												'judela-content-blocks'
											) }
										</Button>
									) }
								</div>
							) }
						/>
					</MediaUploadCheck>
					<SelectControl
						label={ __( 'Play button', 'judela-content-blocks' ) }
						value={ playStyle }
						options={ [
							{
								label: __( 'Round', 'judela-content-blocks' ),
								value: 'circle',
							},
							{
								label: __( 'Button with text', 'judela-content-blocks' ),
								value: 'pill',
							},
						] }
						onChange={ ( v ) => setAttributes( { playStyle: v } ) }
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

			<figure { ...blockProps }>
				<div className="mb-video__frame">
					<div className="mb-video__poster">
						{ poster && (
							<img
								className="mb-video__img"
								src={ poster }
								alt=""
							/>
						) }
						<span className="mb-video__shade" />
						{ showTitle && title && (
							<span className="mb-video__title">{ title }</span>
						) }
						{ playStyle === 'pill' ? (
							<span className="mb-video__play mb-video__play--pill">
								{ PLAY }
								<span>
									{ __( 'Play', 'judela-content-blocks' ) }
									{ duration ? ` · ${ duration }` : '' }
								</span>
							</span>
						) : (
							<>
								<span className="mb-video__play">{ PLAY }</span>
								{ duration && (
									<span className="mb-video__duration">
										{ duration }
									</span>
								) }
							</>
						) }
					</div>
				</div>
			</figure>
		</>
	);
}
