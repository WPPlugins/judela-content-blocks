<?php
/**
 * Requêtes publiques : adresse du visiteur et limite de débit.
 *
 * Derrière un proxy ou un CDN, REMOTE_ADDR est l'adresse du proxy : tous les
 * visiteurs partageraient la même limite. Déclarer l'en-tête posé par le proxy
 * de confiance dans wp-config.php, par exemple :
 *   define( 'MISSING_BLOCKS_IP_HEADER', 'CF-Connecting-IP' ); // Cloudflare
 *   define( 'MISSING_BLOCKS_IP_HEADER', 'X-Forwarded-For' );  // proxy / load balancer
 * Ne le définir QUE si le site est réellement derrière ce proxy : sinon l'en-tête
 * est falsifiable par le visiteur.
 *
 * @package MissingBlocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Adresse IP du visiteur.
 *
 * @return string Adresse IP, ou chaîne vide.
 */
function missing_blocks_client_ip() {
	$ip = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';

	$header = defined( 'MISSING_BLOCKS_IP_HEADER' ) ? strtoupper( str_replace( '-', '_', (string) MISSING_BLOCKS_IP_HEADER ) ) : '';
	if ( '' !== $header ) {
		$header = 0 === strpos( $header, 'HTTP_' ) ? $header : 'HTTP_' . $header;
		if ( ! empty( $_SERVER[ $header ] ) ) {
			// Liste « client, proxy1, proxy2 » : la dernière entrée est celle ajoutée par le proxy de confiance.
			$list      = array_map( 'trim', explode( ',', sanitize_text_field( wp_unslash( $_SERVER[ $header ] ) ) ) );
			$candidate = (string) end( $list );
			if ( filter_var( $candidate, FILTER_VALIDATE_IP ) ) {
				$ip = $candidate;
			}
		}
	}

	/**
	 * Adresse IP utilisée pour les limites de débit.
	 *
	 * @param string $ip Adresse détectée.
	 */
	return (string) apply_filters( 'missing_blocks_client_ip', $ip );
}

/**
 * Limite de débit par visiteur, sur une fenêtre fixe.
 * Chaque appel compte une tentative ; renvoie false une fois la limite atteinte.
 *
 * @param string $bucket Nom court de la limite (ex. « form »).
 * @param int    $limit  Tentatives autorisées par fenêtre.
 * @param int    $window Durée de la fenêtre, en secondes.
 * @return bool True si la tentative est autorisée.
 */
function missing_blocks_rate_limit( $bucket, $limit, $window ) {
	$key  = 'missing_blocks_rl_' . sanitize_key( $bucket ) . '_' . md5( missing_blocks_client_ip() . wp_salt( 'nonce' ) );
	$now  = time();
	$data = get_transient( $key );
	if ( ! is_array( $data ) || empty( $data['until'] ) || (int) $data['until'] <= $now ) {
		$data = array(
			'n'     => 0,
			'until' => $now + (int) $window,
		);
	}
	if ( (int) $data['n'] >= (int) $limit ) {
		return false;
	}
	++$data['n'];
	set_transient( $key, $data, max( 1, (int) $data['until'] - $now ) );
	return true;
}
