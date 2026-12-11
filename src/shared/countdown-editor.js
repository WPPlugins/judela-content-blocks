/**
 * Comptes à rebours — éléments d'édition partagés (bloc gratuit et compte à
 * rebours evergreen de Pro) : aperçu, réglages d'affichage, fin du compte.
 * Mêmes chaînes et contextes que le rendu serveur du bloc gratuit.
 */
import { __, _x, sprintf } from '@wordpress/i18n';
import { useEffect, useState } from '@wordpress/element';
import { RichText } from '@wordpress/block-editor';
import {
	SelectControl,
	ToggleControl,
	TextareaControl,
} from '@wordpress/components';

import { ACCENTS } from './options';
import { split, pad } from './countdown-time';

const INLINE = [ 'core/bold', 'core/italic', 'core/link' ];
const GAP = <div style={ { height: 12 } } />;

/**
 * Heure courante, mise à jour chaque seconde.
 *
 * @param {boolean} live Mettre à jour (faux : valeur figée au montage).
 * @return {number} Horodatage en millisecondes.
 */
export const useNow = ( live = true ) => {
	const [ now, setNow ] = useState( Date.now() );
	useEffect( () => {
		if ( ! live ) {
			return;
		}
		const id = window.setInterval( () => setNow( Date.now() ), 1000 );
		return () => window.clearInterval( id );
	}, [ live ] );
	return now;
};

/**
 * Classes de l'enveloppe du bloc.
 *
 * @param {Object}  attributes Attributs du bloc.
 * @param {boolean} expired    Compte terminé.
 * @return {string} Classes.
 */
export const countdownClasses = ( attributes, expired = false ) =>
	[
		'mb-countdown',
		`mb-countdown--${ attributes.variant }`,
		`mb-countdown--${ attributes.size }`,
		`mb-accent--${ attributes.accent }`,
		`has-text-align-${ attributes.textAlign }`,
		expired ? 'is-expired' : '',
	]
		.filter( Boolean )
		.join( ' ' );

/**
 * Ce que voient les visiteurs à l'échéance (texte de la note d'éditeur).
 *
 * @param {Object} attributes                Attributs du bloc.
 * @param {string} attributes.onExpire       message, hide ou zero.
 * @param {string} attributes.expiredMessage Message personnalisé.
 * @return {string} Texte.
 */
export const afterEndText = ( { onExpire, expiredMessage } ) =>
	( {
		message:
			expiredMessage.replace( /<[^>]*>/g, '' ).trim() ||
			__( 'This offer has ended.', 'judela-content-blocks' ),
		hide: __( 'nothing (the block is hidden)', 'judela-content-blocks' ),
		zero: __( 'the countdown at zero', 'judela-content-blocks' ),
	} )[ onExpire ];

/**
 * Libellé éditable et unités (contenu de l'aperçu).
 *
 * @param {Object}   props               Propriétés.
 * @param {Object}   props.attributes    Attributs du bloc.
 * @param {Function} props.setAttributes Mise à jour des attributs.
 * @param {number}   props.left          Millisecondes restantes.
 * @param {string}   props.note          Note d'éditeur sous les unités (facultatif).
 */
export function CountdownPreview( { attributes, setAttributes, left, note } ) {
	const { label, showDays, showSeconds, unitLabels } = attributes;
	const parts = split( left, showDays );

	const NAMES = {
		d: [
			__( 'Day', 'judela-content-blocks' ),
			__( 'Days', 'judela-content-blocks' ),
			_x( 'd', 'short unit: days', 'judela-content-blocks' ),
		],
		h: [
			__( 'Hour', 'judela-content-blocks' ),
			__( 'Hours', 'judela-content-blocks' ),
			_x( 'h', 'short unit: hours', 'judela-content-blocks' ),
		],
		m: [
			__( 'Minute', 'judela-content-blocks' ),
			__( 'Minutes', 'judela-content-blocks' ),
			_x( 'min', 'short unit: minutes', 'judela-content-blocks' ),
		],
		s: [
			__( 'Second', 'judela-content-blocks' ),
			__( 'Seconds', 'judela-content-blocks' ),
			_x( 's', 'short unit: seconds', 'judela-content-blocks' ),
		],
	};
	const keys = [ showDays && 'd', 'h', 'm', showSeconds && 's' ].filter(
		Boolean
	);
	const unitName = ( key ) => {
		if ( unitLabels === 'short' ) {
			return NAMES[ key ][ 2 ];
		}
		return parts[ key ] === 1 ? NAMES[ key ][ 0 ] : NAMES[ key ][ 1 ];
	};

	return (
		<>
			<RichText
				tagName="p"
				className="mb-countdown__label"
				value={ label }
				onChange={ ( v ) => setAttributes( { label: v } ) }
				placeholder={ __(
					'Label (optional): Offer ends in',
					'judela-content-blocks'
				) }
				allowedFormats={ INLINE }
				disableLineBreaks
			/>
			<div className="mb-countdown__units" aria-hidden="true">
				{ keys.map( ( key ) => (
					<span
						key={ key }
						className="mb-countdown__unit"
						data-unit={ key }
					>
						<span className="mb-countdown__num">
							{ pad( key, parts[ key ] ) }
						</span>
						{ unitLabels !== 'none' && (
							<span className="mb-countdown__name">
								{ unitName( key ) }
							</span>
						) }
					</span>
				) ) }
			</div>
			{ note && <p className="mb-countdown__editor-note">{ note }</p> }
		</>
	);
}

/**
 * Note affichée quand le compte est terminé.
 *
 * @param {Object} attributes Attributs du bloc.
 * @return {string} Texte.
 */
export const expiredNote = ( attributes ) =>
	sprintf(
		/* translators: %s: what visitors see after the end date. */
		__( 'This countdown has ended. Visitors see: %s', 'judela-content-blocks' ),
		afterEndText( attributes )
	);

/**
 * Réglages « À l'échéance » : message, masquage ou zéros.
 *
 * @param {Object}   props               Propriétés.
 * @param {Object}   props.attributes    Attributs du bloc.
 * @param {Function} props.setAttributes Mise à jour des attributs.
 */
export function ExpireControls( { attributes, setAttributes } ) {
	const { onExpire, expiredMessage } = attributes;
	return (
		<>
			<SelectControl
				label={ __( 'When it ends', 'judela-content-blocks' ) }
				value={ onExpire }
				options={ [
					{
						label: __( 'Show a message', 'judela-content-blocks' ),
						value: 'message',
					},
					{
						label: __( 'Hide the block', 'judela-content-blocks' ),
						value: 'hide',
					},
					{
						label: __( 'Stay at zero', 'judela-content-blocks' ),
						value: 'zero',
					},
				] }
				onChange={ ( v ) => setAttributes( { onExpire: v } ) }
				__nextHasNoMarginBottom
				__next40pxDefaultSize
			/>
			{ onExpire === 'message' && (
				<>
					{ GAP }
					<TextareaControl
						label={ __( 'Message', 'judela-content-blocks' ) }
						placeholder={ __(
							'This offer has ended.',
							'judela-content-blocks'
						) }
						value={ expiredMessage }
						onChange={ ( v ) =>
							setAttributes( { expiredMessage: v } )
						}
						rows={ 2 }
						__nextHasNoMarginBottom
					/>
				</>
			) }
		</>
	);
}

/**
 * Réglages d'affichage (contenu du panneau « Affichage »).
 *
 * @param {Object}   props               Propriétés.
 * @param {Object}   props.attributes    Attributs du bloc.
 * @param {Function} props.setAttributes Mise à jour des attributs.
 */
export function DisplayControls( { attributes, setAttributes } ) {
	const { variant, size, accent, unitLabels, showDays, showSeconds } =
		attributes;
	return (
		<>
			<SelectControl
				label={ __( 'Style', 'judela-content-blocks' ) }
				value={ variant }
				options={ [
					{ label: __( 'Cards', 'judela-content-blocks' ), value: 'cards' },
					{
						label: __( 'Solid (gradient)', 'judela-content-blocks' ),
						value: 'solid',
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
			{ GAP }
			<SelectControl
				label={ __( 'Size', 'judela-content-blocks' ) }
				value={ size }
				options={ [
					{ label: __( 'Small', 'judela-content-blocks' ), value: 'small' },
					{ label: __( 'Medium', 'judela-content-blocks' ), value: 'medium' },
					{ label: __( 'Large', 'judela-content-blocks' ), value: 'large' },
				] }
				onChange={ ( v ) => setAttributes( { size: v } ) }
				__nextHasNoMarginBottom
				__next40pxDefaultSize
			/>
			{ GAP }
			<SelectControl
				label={ __( 'Accent color', 'judela-content-blocks' ) }
				value={ accent }
				options={ ACCENTS }
				onChange={ ( v ) => setAttributes( { accent: v } ) }
				__nextHasNoMarginBottom
				__next40pxDefaultSize
			/>
			{ GAP }
			<SelectControl
				label={ __( 'Unit labels', 'judela-content-blocks' ) }
				value={ unitLabels }
				options={ [
					{
						label: __( 'Full (Days)', 'judela-content-blocks' ),
						value: 'full',
					},
					{
						label: __( 'Short (d)', 'judela-content-blocks' ),
						value: 'short',
					},
					{ label: __( 'None', 'judela-content-blocks' ), value: 'none' },
				] }
				onChange={ ( v ) => setAttributes( { unitLabels: v } ) }
				__nextHasNoMarginBottom
				__next40pxDefaultSize
			/>
			{ GAP }
			<ToggleControl
				label={ __( 'Show days', 'judela-content-blocks' ) }
				help={
					showDays
						? undefined
						: __(
								'Hours add up beyond 24 (e.g. 52 h).',
								'judela-content-blocks'
						  )
				}
				checked={ showDays }
				onChange={ ( v ) => setAttributes( { showDays: v } ) }
				__nextHasNoMarginBottom
			/>
			<ToggleControl
				label={ __( 'Show seconds', 'judela-content-blocks' ) }
				checked={ showSeconds }
				onChange={ ( v ) => setAttributes( { showSeconds: v } ) }
				__nextHasNoMarginBottom
			/>
		</>
	);
}
