<?php
/**
 * Désinstallation : supprime les réglages du plugin et les miniatures vidéo en cache.
 * Le contenu des pages n'est jamais modifié.
 *
 * @package MissingBlocks
 */

defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

delete_option( 'missing_blocks_disabled' );

// Miniatures locales du bloc Vidéo légère (régénérées si le plugin est réinstallé).
$missing_blocks_uploads = wp_upload_dir();
$missing_blocks_dir     = trailingslashit( $missing_blocks_uploads['basedir'] ) . 'missing-blocks/video/';
if ( is_dir( $missing_blocks_dir ) ) {
	foreach ( array_merge( (array) glob( $missing_blocks_dir . '*.webp' ), (array) glob( $missing_blocks_dir . '*.jpg' ) ) as $missing_blocks_file ) {
		wp_delete_file( $missing_blocks_file );
	}
	@rmdir( $missing_blocks_dir ); // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged, WordPress.WP.AlternativeFunctions.file_system_operations_rmdir -- dossier vide.
	@rmdir( dirname( $missing_blocks_dir ) ); // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged, WordPress.WP.AlternativeFunctions.file_system_operations_rmdir -- vide si rien d'autre.
}
