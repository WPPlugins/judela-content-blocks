/**
 * Liste à icônes — interface d'édition.
 * Entrée : nouvel élément. Retour arrière sur un élément vide : le supprime.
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
	Button,
	Dropdown,
} from '@wordpress/components';
import { useState, useEffect, useRef } from '@wordpress/element';

import { ACCENTS } from '../../shared/options';
import { ICON_PLUS } from '../../shared/ui-icons';
import { Icon, ICON_OPTIONS } from '../../shared/icons';

const PICKABLE = ICON_OPTIONS.filter( ( o ) => o.value );

function IconPicker( { value, onChange, label } ) {
	return (
		<div className="mb-ilist-picker" role="group" aria-label={ label }>
			{ PICKABLE.map( ( o ) => (
				<button
					type="button"
					key={ o.value }
					className={ o.value === value ? 'is-selected' : '' }
					aria-pressed={ o.value === value }
					aria-label={ o.label }
					title={ o.label }
					onClick={ () => onChange( o.value ) }
				>
					<Icon name={ o.value } />
				</button>
			) ) }
		</div>
	);
}

export default function Edit( { attributes, setAttributes, isSelected } ) {
	const { items, icon, variant, columns, size, dividers, accent } =
		attributes;
	const listRef = useRef();
	const [ focusIndex, setFocusIndex ] = useState( null );

	const blockProps = useBlockProps( {
		ref: listRef,
		className: [
			'mb-ilist',
			`mb-ilist--${ variant }`,
			`mb-ilist--size-${ size }`,
			`mb-accent--${ accent }`,
			dividers ? 'has-dividers' : '',
		]
			.filter( Boolean )
			.join( ' ' ),
		style: { '--mb-cols': columns },
	} );

	// Place le curseur dans l'élément ajouté / précédent.
	useEffect( () => {
		if ( focusIndex === null || ! listRef.current ) {
			return;
		}
		const el = listRef.current.querySelector(
			`[data-mb-index="${ focusIndex }"] [contenteditable]`
		);
		el?.focus();
		setFocusIndex( null );
	}, [ focusIndex, items.length ] );

	const list = items.length ? items : [ { text: '', icon: '' } ];
	const update = ( i, patch ) =>
		setAttributes( {
			items: list.map( ( it, j ) =>
				j === i ? { ...it, ...patch } : it
			),
		} );
	const insertAfter = ( i ) => {
		const next = [ ...list ];
		next.splice( i + 1, 0, { text: '', icon: list[ i ]?.icon || '' } );
		setAttributes( { items: next } );
		setFocusIndex( i + 1 );
	};
	const remove = ( i ) => {
		setAttributes( { items: list.filter( ( _, j ) => j !== i ) } );
		setFocusIndex( Math.max( 0, i - 1 ) );
	};

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Layout', 'judela-content-blocks' ) }>
					<p className="components-base-control__label">
						{ __( 'Default icon', 'judela-content-blocks' ) }
					</p>
					<IconPicker
						value={ icon }
						label={ __( 'Default icon', 'judela-content-blocks' ) }
						onChange={ ( v ) => setAttributes( { icon: v } ) }
					/>
					<div style={ { height: 12 } } />
					<SelectControl
						label={ __( 'Icon style', 'judela-content-blocks' ) }
						value={ variant }
						options={ [
							{
								label: __( 'Plain', 'judela-content-blocks' ),
								value: 'plain',
							},
							{
								label: __( 'Soft circle', 'judela-content-blocks' ),
								value: 'soft',
							},
							{
								label: __( 'Gradient circle', 'judela-content-blocks' ),
								value: 'solid',
							},
						] }
						onChange={ ( v ) => setAttributes( { variant: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<SelectControl
						label={ __( 'Size', 'judela-content-blocks' ) }
						value={ size }
						options={ [
							{
								label: __( 'Small', 'judela-content-blocks' ),
								value: 's',
							},
							{
								label: __( 'Medium', 'judela-content-blocks' ),
								value: 'm',
							},
							{
								label: __( 'Large', 'judela-content-blocks' ),
								value: 'l',
							},
						] }
						onChange={ ( v ) => setAttributes( { size: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<RangeControl
						label={ __( 'Columns', 'judela-content-blocks' ) }
						value={ columns }
						min={ 1 }
						max={ 3 }
						onChange={ ( v ) =>
							setAttributes( { columns: v ?? 1 } )
						}
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<ToggleControl
						label={ __( 'Separator lines', 'judela-content-blocks' ) }
						checked={ dividers }
						onChange={ ( v ) => setAttributes( { dividers: v } ) }
						__nextHasNoMarginBottom
					/>
					<SelectControl
						label={ __( 'Accent color', 'judela-content-blocks' ) }
						value={ accent }
						options={ ACCENTS }
						onChange={ ( v ) => setAttributes( { accent: v } ) }
						help={ __(
							'Tip: use the cross icon on some items to build a pros and cons list.',
							'judela-content-blocks'
						) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
				</PanelBody>
			</InspectorControls>

			<ul { ...blockProps }>
				{ list.map( ( it, i ) => {
					const name = it.icon || icon;
					return (
						<li
							className="mb-ilist__item"
							data-icon={ name }
							data-mb-index={ i }
							key={ i }
						>
							<Dropdown
								popoverProps={ { placement: 'bottom-start' } }
								renderToggle={ ( { isOpen, onToggle } ) => (
									<button
										type="button"
										className="mb-ilist__icon mb-ilist__icon-btn"
										onClick={ onToggle }
										aria-expanded={ isOpen }
										aria-label={ __(
											'Change the icon of this item',
											'judela-content-blocks'
										) }
									>
										<Icon name={ name } />
									</button>
								) }
								renderContent={ ( { onClose } ) => (
									<>
										<IconPicker
											value={ name }
											label={ __(
												'Icon',
												'judela-content-blocks'
											) }
											onChange={ ( v ) => {
												update( i, {
													icon: v === icon ? '' : v,
												} );
												onClose();
											} }
										/>
									</>
								) }
							/>
							<RichText
								tagName="span"
								className="mb-ilist__text"
								value={ it.text }
								onChange={ ( v ) => update( i, { text: v } ) }
								placeholder={ __(
									'List item…',
									'judela-content-blocks'
								) }
								allowedFormats={ [
									'core/bold',
									'core/italic',
									'core/link',
									'core/code',
								] }
								disableLineBreaks
								onKeyDown={ ( e ) => {
									if ( e.key === 'Enter' && ! e.shiftKey ) {
										e.preventDefault();
										insertAfter( i );
									} else if (
										e.key === 'Backspace' &&
										! String( it.text || '' ).length &&
										list.length > 1
									) {
										e.preventDefault();
										remove( i );
									}
								} }
							/>
						</li>
					);
				} ) }
				{ isSelected && (
					<li className="mb-ilist__add-row">
						<Button
							className="mb-ilist__add"
							variant="secondary"
							size="small"
							icon={ ICON_PLUS }
							onClick={ () => insertAfter( list.length - 1 ) }
						>
							{ __( 'Add an item', 'judela-content-blocks' ) }
						</Button>
					</li>
				) }
			</ul>
		</>
	);
}
