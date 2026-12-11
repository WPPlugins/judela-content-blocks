<?php
/**
 * Réglages > Missing Blocks : activation / désactivation bloc par bloc.
 *
 * @package MissingBlocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Slugs des blocs désactivés.
 *
 * @return string[]
 */
function missing_blocks_disabled() {
	$value = get_option( 'missing_blocks_disabled', array() );
	return is_array( $value ) ? array_values( array_map( 'sanitize_key', $value ) ) : array();
}

add_action( 'admin_init', 'missing_blocks_settings_init' );

/**
 * Déclare l'option avec sa fonction de nettoyage.
 */
function missing_blocks_settings_init() {
	register_setting(
		'missing_blocks',
		'missing_blocks_disabled',
		array(
			'type'              => 'array',
			'default'           => array(),
			'sanitize_callback' => 'missing_blocks_sanitize_disabled',
		)
	);
}

/**
 * Nettoie la liste envoyée : on stocke les blocs NON cochés (désactivés).
 *
 * @param mixed $enabled Slugs cochés (activés).
 * @return string[]
 */
function missing_blocks_sanitize_disabled( $enabled ) {
	$enabled = is_array( $enabled ) ? array_map( 'sanitize_key', $enabled ) : array();
	$all     = array_keys( missing_blocks_available() );
	return array_values( array_diff( $all, $enabled ) );
}

add_action( 'admin_menu', 'missing_blocks_settings_menu' );

/**
 * Ajoute la page de réglages.
 */
function missing_blocks_settings_menu() {
	add_options_page(
		__( 'Judela Content Blocks', 'judela-content-blocks' ),
		__( 'Judela Content Blocks', 'judela-content-blocks' ),
		'manage_options',
		'missing-blocks',
		'missing_blocks_settings_page'
	);
}

/**
 * Affiche la page de réglages.
 */
function missing_blocks_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$disabled = missing_blocks_disabled();
	?>
	<div class="wrap">
		<h1><?php esc_html_e( 'Judela Content Blocks', 'judela-content-blocks' ); ?></h1>
		<p><?php esc_html_e( 'Uncheck the blocks you don’t use: they disappear from the editor and their files are no longer loaded.', 'judela-content-blocks' ); ?></p>
		<form method="post" action="options.php">
			<?php settings_fields( 'missing_blocks' ); ?>
			<table class="form-table" role="presentation">
				<tbody>
				<?php foreach ( missing_blocks_available() as $slug => $dir ) : ?>
					<?php
					$meta = missing_blocks_block_meta( $dir );
					// Même traduction que register_block_type() (fonctionne aussi pour un bloc désactivé, donc non enregistré).
					$domain = isset( $meta['textdomain'] ) ? $meta['textdomain'] : 'judela-content-blocks';
					// phpcs:disable WordPress.WP.I18n -- chaînes issues de block.json, extraites par make-pot.
					$title = isset( $meta['title'] ) ? translate_with_gettext_context( $meta['title'], 'block title', $domain ) : $slug;
					$desc  = isset( $meta['description'] ) ? translate_with_gettext_context( $meta['description'], 'block description', $domain ) : '';
					// phpcs:enable WordPress.WP.I18n
					?>
					<tr>
						<th scope="row"><?php echo esc_html( $title ); ?></th>
						<td>
							<label>
								<input type="checkbox" name="missing_blocks_disabled[]" value="<?php echo esc_attr( $slug ); ?>" <?php checked( ! in_array( $slug, $disabled, true ) ); ?> />
								<?php esc_html_e( 'Enabled', 'judela-content-blocks' ); ?>
							</label>
							<?php if ( $desc ) : ?>
								<p class="description"><?php echo esc_html( $desc ); ?></p>
							<?php endif; ?>
						</td>
					</tr>
				<?php endforeach; ?>
				</tbody>
			</table>
			<?php submit_button(); ?>
		</form>

		<?php if ( ! missing_blocks_has_pro() ) : ?>
			<div class="card" style="max-width:640px">
				<h2><?php esc_html_e( 'Pro add-on', 'judela-content-blocks' ); ?></h2>
				<p><?php esc_html_e( 'Adds 11 advanced blocks (Pricing Table, Feature Tabs, Filterable Grid, Multi-step Form, Image Hotspots, Timeline, Comparison Table, Team Cards, Product Review, Newsletter, Evergreen Countdown) and priority support.', 'judela-content-blocks' ); ?></p>
				<p><a class="button button-primary" href="<?php echo esc_url( 'https://missingblocks.net/tarifs/' ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Discover the Pro version', 'judela-content-blocks' ); ?></a></p>
			</div>
		<?php endif; ?>
	</div>
	<?php
}
