/**
 * Encadré — interface d'édition.
 * Titre éditable sur place (vide : nom du type), contenu en blocs libres.
 */
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	useInnerBlocksProps,
	InspectorControls,
	BlockControls,
	RichText,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	ToolbarDropdownMenu,
} from '@wordpress/components';

import { ACCENTS } from '../../shared/options';
import { Icon, ICON_OPTIONS } from '../../shared/icons';
import { TYPES, TYPE_OPTIONS } from './types';

const TEMPLATE = [
	[
		'core/paragraph',
		{ placeholder: __( 'Write the content of the box…', 'judela-content-blocks' ) },
	],
];

export default function Edit( { attributes, setAttributes } ) {
	const { type, variant, title, showTitle, showIcon, icon, accent } =
		attributes;
	const current = TYPES[ type ] || TYPES.info;
	const iconName = icon || current.icon;

	const blockProps = useBlockProps( {
		className: [
			'mb-callout',
			`mb-callout--${ type }`,
			`mb-callout--${ variant }`,
			`mb-accent--${ accent }`,
			showIcon && iconName ? 'has-icon' : '',
		]
			.filter( Boolean )
			.join( ' ' ),
		role: 'note',
	} );

	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'mb-callout__content' },
		{ template: TEMPLATE, templateLock: false }
	);

	return (
		<>
			<BlockControls group="block">
				<ToolbarDropdownMenu
					icon={ <Icon name={ current.icon } /> }
					label={ __( 'Callout type', 'judela-content-blocks' ) }
					controls={ TYPE_OPTIONS.map( ( o ) => ( {
						title: o.label,
						icon: <Icon name={ TYPES[ o.value ].icon } />,
						isActive: o.value === type,
						onClick: () => setAttributes( { type: o.value } ),
					} ) ) }
				/>
			</BlockControls>

			<InspectorControls>
				<PanelBody title={ __( 'Callout', 'judela-content-blocks' ) }>
					<SelectControl
						label={ __( 'Type', 'judela-content-blocks' ) }
						value={ type }
						options={ TYPE_OPTIONS }
						onChange={ ( v ) => setAttributes( { type: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					<SelectControl
						label={ __( 'Style', 'judela-content-blocks' ) }
						value={ variant }
						options={ [
							{
								label: __( 'Soft', 'judela-content-blocks' ),
								value: 'soft',
							},
							{
								label: __( 'Outline', 'judela-content-blocks' ),
								value: 'outline',
							},
							{
								label: __( 'Solid', 'judela-content-blocks' ),
								value: 'solid',
							},
							{
								label: __(
									'Minimal (side line)',
									'judela-content-blocks'
								),
								value: 'minimal',
							},
						] }
						onChange={ ( v ) => setAttributes( { variant: v } ) }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<div style={ { height: 12 } } />
					{ type === 'note' && (
						<>
							<SelectControl
								label={ __( 'Accent color', 'judela-content-blocks' ) }
								value={ accent }
								options={ ACCENTS }
								onChange={ ( v ) =>
									setAttributes( { accent: v } )
								}
								__nextHasNoMarginBottom
								__next40pxDefaultSize
							/>
							<div style={ { height: 12 } } />
						</>
					) }
					<ToggleControl
						label={ __( 'Show the title', 'judela-content-blocks' ) }
						help={
							showTitle
								? __(
										'Leave it empty to use the name of the type.',
										'judela-content-blocks'
								  )
								: __(
										'Hidden title: still read by screen readers.',
										'judela-content-blocks'
								  )
						}
						checked={ showTitle }
						onChange={ ( v ) => setAttributes( { showTitle: v } ) }
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __( 'Show the icon', 'judela-content-blocks' ) }
						checked={ showIcon }
						onChange={ ( v ) => setAttributes( { showIcon: v } ) }
						__nextHasNoMarginBottom
					/>
					{ showIcon && (
						<SelectControl
							label={ __( 'Icon', 'judela-content-blocks' ) }
							value={ icon }
							options={ [
								{
									label: __(
										'Default for the type',
										'judela-content-blocks'
									),
									value: '',
								},
								...ICON_OPTIONS.filter( ( o ) => o.value ),
							] }
							onChange={ ( v ) => setAttributes( { icon: v } ) }
							__nextHasNoMarginBottom
							__next40pxDefaultSize
						/>
					) }
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				{ showIcon && iconName && (
					<span className="mb-callout__icon">
						<Icon name={ iconName } />
					</span>
				) }
				<div className="mb-callout__body">
					{ showTitle && (
						<RichText
							tagName="p"
							className="mb-callout__title"
							value={ title }
							onChange={ ( v ) => setAttributes( { title: v } ) }
							placeholder={ current.label }
							allowedFormats={ [
								'core/bold',
								'core/italic',
								'core/link',
							] }
							disableLineBreaks
						/>
					) }
					<div { ...innerBlocksProps } />
				</div>
			</div>
		</>
	);
}
