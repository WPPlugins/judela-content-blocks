/**
 * Compte à rebours — interface d'édition.
 * Aperçu en direct (une mise à jour par seconde) ; date dans le fuseau du site.
 * Aperçu et réglages d'affichage partagés avec Pro : shared/countdown-editor.
 */
import { __ } from '@wordpress/i18n';
import { useEffect } from '@wordpress/element';
import { useDispatch } from '@wordpress/data';
import {
	useBlockProps,
	InspectorControls,
	BlockControls,
	AlignmentControl,
	store as blockEditorStore,
} from '@wordpress/block-editor';
import {
	PanelBody,
	Dropdown,
	Button,
	DateTimePicker,
	BaseControl,
} from '@wordpress/components';
import { getDate, date, dateI18n, getSettings } from '@wordpress/date';

import {
	useNow,
	countdownClasses,
	expiredNote,
	CountdownPreview,
	ExpireControls,
	DisplayControls,
} from '../../shared/countdown-editor';

// Format 12 h si le format d'heure du site contient a/A (comme le bloc Date de WordPress).
const is12Hour = () =>
	/a(?!\\)/i.test( getSettings().formats.time.toLowerCase() );

export default function Edit( { attributes, setAttributes } ) {
	const { endDate, textAlign } = attributes;

	const { __unstableMarkNextChangeAsNotPersistent: notPersistent } =
		useDispatch( blockEditorStore );

	// Nouveau bloc : fin dans 7 jours à 23:59 (heure du site), sans étape d'annulation.
	useEffect( () => {
		if ( ! endDate ) {
			notPersistent();
			setAttributes( {
				endDate:
					date( 'Y-m-d', Date.now() + 7 * 86400000 ) + 'T23:59:00',
			} );
		}
	}, [] ); // eslint-disable-line react-hooks/exhaustive-deps

	const now = useNow();
	const end = endDate ? getDate( endDate ).getTime() : 0;
	const left = end ? end - now : 0;
	const expired = !! end && left <= 0;

	const blockProps = useBlockProps( {
		className: countdownClasses( attributes, expired ),
	} );

	const dateLabel = endDate
		? dateI18n(
				`${ getSettings().formats.date } ${
					getSettings().formats.time
				}`,
				endDate
		  )
		: __( 'Choose a date', 'judela-content-blocks' );

	return (
		<>
			<BlockControls group="block">
				<AlignmentControl
					value={ textAlign }
					onChange={ ( v ) =>
						setAttributes( { textAlign: v || 'center' } )
					}
				/>
			</BlockControls>

			<InspectorControls>
				<PanelBody title={ __( 'End date', 'judela-content-blocks' ) }>
					<BaseControl
						id="mb-countdown-date"
						label={ __( 'Ends on', 'judela-content-blocks' ) }
						help={ __(
							'Time zone of the site (Settings › General).',
							'judela-content-blocks'
						) }
						__nextHasNoMarginBottom
					>
						<Dropdown
							popoverProps={ { placement: 'left-start' } }
							renderToggle={ ( { isOpen, onToggle } ) => (
								<Button
									id="mb-countdown-date"
									variant="secondary"
									onClick={ onToggle }
									aria-expanded={ isOpen }
									style={ {
										display: 'flex',
										width: '100%',
										justifyContent: 'center',
									} }
								>
									{ dateLabel }
								</Button>
							) }
							renderContent={ () => (
								<div style={ { padding: 8 } }>
									<DateTimePicker
										currentDate={ endDate || undefined }
										onChange={ ( v ) =>
											setAttributes( {
												endDate: v || '',
											} )
										}
										is12Hour={ is12Hour() }
									/>
								</div>
							) }
						/>
					</BaseControl>
					<div style={ { height: 12 } } />
					<ExpireControls
						attributes={ attributes }
						setAttributes={ setAttributes }
					/>
				</PanelBody>

				<PanelBody title={ __( 'Display', 'judela-content-blocks' ) }>
					<DisplayControls
						attributes={ attributes }
						setAttributes={ setAttributes }
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<CountdownPreview
					attributes={ attributes }
					setAttributes={ setAttributes }
					left={ left }
					note={ expired ? expiredNote( attributes ) : '' }
				/>
			</div>
		</>
	);
}
