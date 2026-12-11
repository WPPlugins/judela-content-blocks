/**
 * Chiffres clés — interface d'édition.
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
	RangeControl,
	TextControl,
	Button,
} from '@wordpress/components';

import { ACCENTS } from '../../shared/options';
import {
	ICON_NEXT,
	ICON_PLUS,
	ICON_PREV,
	ICON_TRASH,
} from '../../shared/ui-icons';
import { Icon, ICON_OPTIONS } from '../../shared/icons';

const blank = () => ( {
	value: '',
	prefix: '',
	suffix: '',
	label: '',
	icon: '',
} );

export default function Edit( { attributes, setAttributes } ) {
	const {
		items,
		columns,
		variant,
		textAlign,
		gradientNumbers: gradient,
		animate,
		accent,
	} = attributes;

	const blockProps = useBlockProps( {
		className: [
			'mb-stats',
			`mb-stats--${ variant }`,
			`mb-accent--${ accent }`,
			textAlign === 'left' ? 'is-left' : '',
			gradient ? 'has-gradient-numbers' : '',
		]
			.filter( Boolean )
			.join( ' ' ),
		style: { '--mb-cols': columns },
	} );

	const update = ( i, patch ) =>
		setAttributes( {
			items: items.map( ( s, j ) =>
				j === i ? { ...s, ...patch } : s
			),
		} );
	const move = ( i, d ) => {
		const next = [ ...items ];
		const [ item ] = next.splice( i, 1 );
		next.splice( i + d, 0, item );
		setAttributes( { items: next } );
	};

	if ( ! items.length ) {
		return (
			<div { ...blockProps }>
				<div className="components-placeholder">
					<div className="components-placeholder__label">
						{ __( 'Stats Counter', 'judela-content-blocks' ) }
					</div>
					<div className="components-placeholder__instructions">
						{ __(
							'Your key figures (customers, years, projects…), animated when they come into view.',
							'judela-content-blocks'
						) }
					</div>
					<Button
						variant="primary"
						onClick={ () =>
							setAttributes( {
								items: [ blank(), blank(), blank(), blank() ],
							} )
						}
					>
						{ __( 'Start with 4 figures', 'judela-content-blocks' ) }
					</Button>
				</div>
			</div>
		);
	}

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Layout', 'judela-content-blocks' ) }>
					<RangeControl
						label={ __( 'Columns', 'judela-content-blocks' ) }
						value={ columns }
						min={ 1 }
						max={ 6 }
						onChange={ ( v ) =>
							setAttributes( { columns: v ?? 4 } )
						}
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<SelectControl
						label={ __( 'Style', 'judela-content-blocks' ) }
						value={ variant }
						options={ [
							{
								label: __( 'Plain', 'judela-content-blocks' ),
								value: 'plain',
							},
							{
								label: __( 'Cards', 'judela-content-blocks' ),
								value: 'cards',
							},
							{
								label: __( 'Separators', 'judela-content-blocks' ),
								value: 'divided',
							},
						] }
						onChange={ ( v ) => setAttributes( { variant: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<SelectControl
						label={ __( 'Alignment', 'judela-content-blocks' ) }
						value={ textAlign }
						options={ [
							{
								label: __( 'Centered', 'judela-content-blocks' ),
								value: 'center',
							},
							{
								label: __( 'Left', 'judela-content-blocks' ),
								value: 'left',
							},
						] }
						onChange={ ( v ) => setAttributes( { textAlign: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<ToggleControl
						label={ __( 'Gradient numbers', 'judela-content-blocks' ) }
						checked={ gradient }
						onChange={ ( v ) =>
							setAttributes( { gradientNumbers: v } )
						}
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __( 'Count up when visible', 'judela-content-blocks' ) }
						help={ __(
							'Disabled automatically for visitors who prefer reduced motion. Only plain numbers (1 200, 98,5) are animated.',
							'judela-content-blocks'
						) }
						checked={ animate }
						onChange={ ( v ) => setAttributes( { animate: v } ) }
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
				<PanelBody
					title={ __( 'Prefix, suffix and icon', 'judela-content-blocks' ) }
					initialOpen={ false }
				>
					{ items.map( ( s, i ) => (
						<div
							key={ i }
							style={ {
								paddingBottom: 12,
								marginBottom: 12,
								borderBottom: '1px solid #e0e0e0',
							} }
						>
							<strong>{ s.value || '—' }</strong>
							<div
								style={ {
									display: 'grid',
									gridTemplateColumns: '1fr 1fr',
									gap: 8,
									marginTop: 6,
								} }
							>
								<TextControl
									label={ __( 'Prefix', 'judela-content-blocks' ) }
									value={ s.prefix }
									placeholder="+"
									onChange={ ( v ) =>
										update( i, { prefix: v } )
									}
									__nextHasNoMarginBottom
									__next40pxDefaultSize
								/>
								<TextControl
									label={ __( 'Suffix', 'judela-content-blocks' ) }
									value={ s.suffix }
									placeholder="%"
									onChange={ ( v ) =>
										update( i, { suffix: v } )
									}
									__nextHasNoMarginBottom
									__next40pxDefaultSize
								/>
							</div>
							<div style={ { height: 8 } } />
							<SelectControl
								label={ __( 'Icon', 'judela-content-blocks' ) }
								value={ s.icon }
								options={ ICON_OPTIONS }
								onChange={ ( v ) => update( i, { icon: v } ) }
								__nextHasNoMarginBottom
								__next40pxDefaultSize
							/>
						</div>
					) ) }
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<ul className="mb-stats__list">
					{ items.map( ( s, i ) => (
						<li className="mb-stats__item" key={ i }>
							{ s.icon && (
								<span className="mb-stats__icon">
									<Icon name={ s.icon } />
								</span>
							) }
							<p className="mb-stats__value">
								<span className="mb-stats__edit-value">
									{ s.prefix && (
										<span className="mb-stats__affix">
											{ s.prefix }
										</span>
									) }
									<RichText
										tagName="span"
										className="mb-stats__num"
										value={ s.value }
										onChange={ ( v ) =>
											update( i, {
												value: v.replace(
													/<[^>]+>/g,
													''
												),
											} )
										}
										placeholder="100"
										allowedFormats={ [] }
										aria-label={ __(
											'Number',
											'judela-content-blocks'
										) }
									/>
									{ s.suffix && (
										<span className="mb-stats__affix">
											{ s.suffix }
										</span>
									) }
								</span>
							</p>
							<RichText
								tagName="p"
								className="mb-stats__label"
								value={ s.label }
								onChange={ ( v ) => update( i, { label: v } ) }
								placeholder={ __(
									'Label (e.g. happy customers)',
									'judela-content-blocks'
								) }
								allowedFormats={ [
									'core/bold',
									'core/italic',
								] }
							/>
							<div className="mb-stats__tools">
								<Button
									size="small"
									icon={ ICON_PREV }
									label={ __( 'Move up', 'judela-content-blocks' ) }
									disabled={ i === 0 }
									onClick={ () => move( i, -1 ) }
								/>
								<Button
									size="small"
									icon={ ICON_NEXT }
									label={ __( 'Move down', 'judela-content-blocks' ) }
									disabled={ i === items.length - 1 }
									onClick={ () => move( i, 1 ) }
								/>
								<Button
									size="small"
									icon={ ICON_TRASH }
									isDestructive
									label={ __( 'Remove', 'judela-content-blocks' ) }
									onClick={ () =>
										setAttributes( {
											items: items.filter(
												( _, j ) => j !== i
											),
										} )
									}
								/>
							</div>
						</li>
					) ) }
				</ul>
				<Button
					className="mb-stats__add"
					variant="secondary"
					icon={ ICON_PLUS }
					onClick={ () =>
						setAttributes( { items: [ ...items, blank() ] } )
					}
				>
					{ __( 'Add a figure', 'judela-content-blocks' ) }
				</Button>
			</div>
		</>
	);
}
