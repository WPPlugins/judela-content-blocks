<?php
/**
 * Rendu serveur — Compte à rebours.
 *
 * La date de fin est saisie dans le fuseau horaire du site (Réglages > Général).
 * Les chiffres sont calculés ici : corrects sans JavaScript, sans saut de mise
 * en page au chargement. Le script (view.js) les met à jour chaque seconde et
 * gère l'échéance même si la page vient d'un cache.
 *
 * Accessibilité : les chiffres qui changent sont masqués aux lecteurs d'écran
 * (aucune annonce chaque seconde) ; ils lisent la date de fin, en texte fixe.
 *
 * @package MissingBlocks
 *
 * @var array    $attributes Attributs du bloc.
 * @var string   $content    Non utilisé.
 * @var WP_Block $block      Instance du bloc.
 */

defined( 'ABSPATH' ) || exit;

$missing_blocks_raw = (string) ( $attributes['endDate'] ?? '' );
if ( '' === $missing_blocks_raw ) {
	return;
}
try {
	$missing_blocks_end = new DateTimeImmutable( $missing_blocks_raw, wp_timezone() );
} catch ( Exception $missing_blocks_error ) {
	return;
}

$missing_blocks_end_ts  = $missing_blocks_end->getTimestamp();
$missing_blocks_left    = max( 0, $missing_blocks_end_ts - time() );
$missing_blocks_expire  = in_array( $attributes['onExpire'] ?? 'message', array( 'message', 'hide', 'zero' ), true ) ? $attributes['onExpire'] : 'message';
$missing_blocks_expired = 0 === $missing_blocks_left;
$missing_blocks_show_d  = ! empty( $attributes['showDays'] );
$missing_blocks_show_s  = ! empty( $attributes['showSeconds'] );
$missing_blocks_labels  = in_array( $attributes['unitLabels'] ?? 'full', array( 'full', 'short', 'none' ), true ) ? $attributes['unitLabels'] : 'full';
$missing_blocks_inline  = array(
	'strong' => array(),
	'em'     => array(),
	'br'     => array(),
	'mark'   => array( 'class' => true ),
	'a'      => array(
		'href'   => true,
		'target' => true,
		'rel'    => true,
	),
);

if ( $missing_blocks_expired && 'hide' === $missing_blocks_expire ) {
	return;
}

// Valeurs initiales. Sans les jours, les heures cumulent (ex. 52 h).
$missing_blocks_days  = $missing_blocks_show_d ? intdiv( $missing_blocks_left, DAY_IN_SECONDS ) : 0;
$missing_blocks_rest  = $missing_blocks_left - $missing_blocks_days * DAY_IN_SECONDS;
$missing_blocks_units = array();
if ( $missing_blocks_show_d ) {
	$missing_blocks_units['d'] = array( $missing_blocks_days, __( 'Day', 'judela-content-blocks' ), __( 'Days', 'judela-content-blocks' ), _x( 'd', 'short unit: days', 'judela-content-blocks' ) );
}
$missing_blocks_units['h'] = array( intdiv( $missing_blocks_rest, HOUR_IN_SECONDS ), __( 'Hour', 'judela-content-blocks' ), __( 'Hours', 'judela-content-blocks' ), _x( 'h', 'short unit: hours', 'judela-content-blocks' ) );
$missing_blocks_units['m'] = array( intdiv( $missing_blocks_rest % HOUR_IN_SECONDS, MINUTE_IN_SECONDS ), __( 'Minute', 'judela-content-blocks' ), __( 'Minutes', 'judela-content-blocks' ), _x( 'min', 'short unit: minutes', 'judela-content-blocks' ) );
if ( $missing_blocks_show_s ) {
	$missing_blocks_units['s'] = array( $missing_blocks_rest % MINUTE_IN_SECONDS, __( 'Second', 'judela-content-blocks' ), __( 'Seconds', 'judela-content-blocks' ), _x( 's', 'short unit: seconds', 'judela-content-blocks' ) );
}

$missing_blocks_list = '';
foreach ( $missing_blocks_units as $missing_blocks_key => $missing_blocks_u ) {
	list( $missing_blocks_n, $missing_blocks_one, $missing_blocks_many, $missing_blocks_short ) = $missing_blocks_u;

	$missing_blocks_name = '';
	if ( 'full' === $missing_blocks_labels ) {
		$missing_blocks_name = sprintf(
			'<span class="mb-countdown__name" data-one="%1$s" data-many="%2$s">%3$s</span>',
			esc_attr( $missing_blocks_one ),
			esc_attr( $missing_blocks_many ),
			esc_html( 1 === $missing_blocks_n ? $missing_blocks_one : $missing_blocks_many )
		);
	} elseif ( 'short' === $missing_blocks_labels ) {
		$missing_blocks_name = '<span class="mb-countdown__name">' . esc_html( $missing_blocks_short ) . '</span>';
	}

	$missing_blocks_list .= sprintf(
		'<span class="mb-countdown__unit" data-unit="%1$s"><span class="mb-countdown__num">%2$s</span>%3$s</span>',
		esc_attr( $missing_blocks_key ),
		esc_html( 'd' === $missing_blocks_key ? (string) $missing_blocks_n : str_pad( (string) $missing_blocks_n, 2, '0', STR_PAD_LEFT ) ),
		$missing_blocks_name
	);
}

$missing_blocks_label = wp_kses( (string) ( $attributes['label'] ?? '' ), $missing_blocks_inline );
$missing_blocks_msg   = wp_kses( (string) ( $attributes['expiredMessage'] ?? '' ), $missing_blocks_inline );
if ( '' === trim( wp_strip_all_tags( $missing_blocks_msg ) ) ) {
	$missing_blocks_msg = esc_html__( 'This offer has ended.', 'judela-content-blocks' );
}

// Date de fin lisible, dans le format et le fuseau du site.
$missing_blocks_when = sprintf(
	/* translators: %s: end date and time, e.g. "31 December 2026 23:59". */
	__( 'Ends on %s', 'judela-content-blocks' ),
	wp_date( get_option( 'date_format' ) . ' ' . get_option( 'time_format' ), $missing_blocks_end_ts )
);

$missing_blocks_show_msg = $missing_blocks_expired && 'message' === $missing_blocks_expire;

$missing_blocks_extra = array(
	'class'          => implode(
		' ',
		array(
			'mb-countdown',
			'mb-countdown--' . sanitize_html_class( $attributes['variant'] ?? 'cards' ),
			'mb-countdown--' . sanitize_html_class( $attributes['size'] ?? 'medium' ),
			'mb-accent--' . sanitize_html_class( $attributes['accent'] ?? 'royal' ),
			'has-text-align-' . sanitize_html_class( $attributes['textAlign'] ?? 'center' ),
			$missing_blocks_expired ? 'is-expired' : '',
		)
	),
	'data-mb-end'    => (string) ( $missing_blocks_end_ts * 1000 ),
	'data-mb-expire' => $missing_blocks_expire,
);

echo wp_kses(
	sprintf(
		'<div %1$s>%2$s<div class="mb-countdown__units" aria-hidden="true"%3$s>%4$s</div><p class="mb-visually-hidden"><time datetime="%5$s">%6$s</time></p><p class="mb-countdown__expired" role="status"%7$s>%8$s</p></div>',
		get_block_wrapper_attributes( $missing_blocks_extra ),
		'' !== trim( wp_strip_all_tags( $missing_blocks_label ) ) ? '<p class="mb-countdown__label"' . ( $missing_blocks_show_msg ? ' hidden' : '' ) . '>' . $missing_blocks_label . '</p>' : '',
		$missing_blocks_show_msg ? ' hidden' : '',
		$missing_blocks_list,
		esc_attr( gmdate( 'c', $missing_blocks_end_ts ) ),
		esc_html( $missing_blocks_when ),
		$missing_blocks_show_msg ? '' : ' hidden',
		$missing_blocks_msg
	),
	missing_blocks_allowed_html()
);
