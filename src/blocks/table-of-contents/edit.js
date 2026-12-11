/**
 * Sommaire — interface d'édition.
 * L'aperçu lit en direct les blocs « Titre » de la page.
 */
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	RichText,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	CheckboxControl,
} from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { useMemo } from '@wordpress/element';

import { ACCENTS } from '../../shared/options';

// DOMParser crée un document inerte : ni script ni gestionnaire (onerror…) n'y est exécuté,
// contrairement à innerHTML sur un élément du document de l'éditeur.
const parser = new window.DOMParser();

const toText = ( value ) => {
	const html =
		typeof value === 'string'
			? value
			: value?.toHTMLString?.() ?? String( value ?? '' );
	const doc = parser.parseFromString( html, 'text/html' );
	return ( doc.body.textContent || '' ).replace( /\s+/g, ' ' ).trim();
};

const collect = ( blocks, out = [] ) => {
	blocks.forEach( ( b ) => {
		if ( b.name === 'core/heading' ) {
			const text = toText( b.attributes.content );
			if ( text ) {
				out.push( {
					level: b.attributes.level || 2,
					text,
					id: b.clientId,
				} );
			}
		}
		if ( b.innerBlocks?.length ) {
			collect( b.innerBlocks, out );
		}
	} );
	return out;
};

/**
 * Même imbrication que render.php (un niveau de plus au maximum).
 *
 * @param {Array} items Titres { level, text, id }.
 * @return {Array} Arbre des titres.
 */
const nest = ( items ) => {
	const min = Math.min( ...items.map( ( h ) => h.level ) );
	const root = [];
	const stack = [ root ];
	let depth = 0;
	items.forEach( ( h, i ) => {
		const d =
			i > 0 ? Math.min( Math.max( 0, h.level - min ), depth + 1 ) : 0;
		while ( stack.length - 1 > d ) {
			stack.pop();
		}
		if ( d > stack.length - 1 ) {
			const parent = stack[ stack.length - 1 ];
			const last = parent[ parent.length - 1 ];
			last.children = [];
			stack.push( last.children );
		}
		stack[ stack.length - 1 ].push( { ...h } );
		depth = d;
	} );
	return root;
};

const List = ( { items } ) => (
	<ol className="mb-toc__list">
		{ items.map( ( h ) => (
			<li className="mb-toc__item" key={ h.id }>
				<span className="mb-toc__link">{ h.text }</span>
				{ h.children && <List items={ h.children } /> }
			</li>
		) ) }
	</ol>
);

export default function Edit( { attributes, setAttributes, clientId } ) {
	const {
		title = __( 'Contents', 'judela-content-blocks' ),
		levels,
		numbered,
		collapsible,
		startOpen,
		sticky,
		scrollSpy,
		accent,
	} = attributes;

	const blocks = useSelect(
		( select ) => select( 'core/block-editor' ).getBlocks(),
		[]
	);
	const items = useMemo(
		() =>
			collect( blocks ).filter(
				( h ) => h.id !== clientId && levels.includes( h.level )
			),
		[ blocks, clientId, levels ]
	);

	const blockProps = useBlockProps( {
		className: [
			'mb-toc',
			`mb-accent--${ accent }`,
			numbered ? 'is-numbered' : '',
		]
			.filter( Boolean )
			.join( ' ' ),
	} );

	const toggleLevel = ( level, on ) => {
		const next = on
			? [ ...new Set( [ ...levels, level ] ) ].sort()
			: levels.filter( ( l ) => l !== level );
		setAttributes( { levels: next.length ? next : [ 2 ] } );
	};

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Contents', 'judela-content-blocks' ) }>
					<p className="components-base-control__label">
						{ __( 'Heading levels included', 'judela-content-blocks' ) }
					</p>
					<div className="mb-toc-levels">
						{ [ 2, 3, 4, 5, 6 ].map( ( l ) => (
							<CheckboxControl
								key={ l }
								label={ `H${ l }` }
								checked={ levels.includes( l ) }
								onChange={ ( v ) => toggleLevel( l, v ) }
								__nextHasNoMarginBottom
							/>
						) ) }
					</div>
					<ToggleControl
						label={ __(
							'Numbered (1, 1.1, 1.2…)',
							'judela-content-blocks'
						) }
						checked={ numbered }
						onChange={ ( v ) => setAttributes( { numbered: v } ) }
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __( 'Collapsible', 'judela-content-blocks' ) }
						checked={ collapsible }
						onChange={ ( v ) =>
							setAttributes( { collapsible: v } )
						}
						__nextHasNoMarginBottom
					/>
					{ collapsible && (
						<ToggleControl
							label={ __( 'Open by default', 'judela-content-blocks' ) }
							checked={ startOpen }
							onChange={ ( v ) =>
								setAttributes( { startOpen: v } )
							}
							__nextHasNoMarginBottom
						/>
					) }
					<ToggleControl
						label={ __(
							'Highlight the section being read',
							'judela-content-blocks'
						) }
						help={ __(
							'Optional script of less than 1 KB. The table of contents works without it.',
							'judela-content-blocks'
						) }
						checked={ scrollSpy }
						onChange={ ( v ) => setAttributes( { scrollSpy: v } ) }
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __(
							'Stay visible while scrolling',
							'judela-content-blocks'
						) }
						help={ __(
							'Useful when the table of contents is placed in a side column.',
							'judela-content-blocks'
						) }
						checked={ sticky }
						onChange={ ( v ) => setAttributes( { sticky: v } ) }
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

			<nav { ...blockProps }>
				<div className="mb-toc__head">
					<RichText
						tagName="span"
						className="mb-toc__title"
						value={ title }
						onChange={ ( v ) => setAttributes( { title: v } ) }
						placeholder={ __( 'Contents', 'judela-content-blocks' ) }
						allowedFormats={ [] }
					/>
					{ items.length > 0 && (
						<span className="mb-toc__count">{ items.length }</span>
					) }
				</div>
				{ items.length ? (
					<List items={ nest( items ) } />
				) : (
					<p className="mb-toc__empty">
						{ __(
							'Add headings (H2, H3…) to the page: the table of contents fills in automatically.',
							'judela-content-blocks'
						) }
					</p>
				) }
			</nav>
		</>
	);
}
