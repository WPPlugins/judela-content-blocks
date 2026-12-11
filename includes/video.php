<?php
/**
 * Vidéo légère : analyse des liens YouTube / Vimeo et miniatures locales.
 *
 * La miniature est téléchargée une seule fois côté serveur, redimensionnée et
 * enregistrée dans uploads/missing-blocks/video/ : le visiteur ne contacte
 * ni YouTube ni Vimeo tant qu'il n'a pas cliqué sur « Lire » (performance + RGPD).
 *
 * @package MissingBlocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Fournisseur et identifiant d'une vidéo.
 *
 * @param string $url Lien de la vidéo.
 * @return array{provider:string, id:string, hash:string, vertical:bool}|null
 */
function missing_blocks_video_parse( $url ) {
	$url = trim( (string) $url );
	if ( preg_match( '~(?:youtube(?:-nocookie)?\.com/(?:watch\?(?:[^#]*&)?v=|embed/|shorts/|live/|v/)|youtu\.be/)([A-Za-z0-9_-]{11})~i', $url, $m ) ) {
		return array(
			'provider' => 'youtube',
			'id'       => $m[1],
			'hash'     => '',
			'vertical' => false !== stripos( $url, '/shorts/' ),
		);
	}
	if ( preg_match( '~vimeo\.com/(?:video/|channels/[^/]+/|groups/[^/]+/videos/)?(\d{6,12})(?:/([a-f0-9]{6,}))?~i', $url, $m ) ) {
		$hash = $m[2] ?? '';
		if ( '' === $hash && preg_match( '~[?&]h=([a-f0-9]{6,})~i', $url, $h ) ) {
			$hash = $h[1];
		}
		return array(
			'provider' => 'vimeo',
			'id'       => $m[1],
			'hash'     => $hash,
			'vertical' => false,
		);
	}
	return null;
}

/**
 * Adresse du lecteur intégré (chargé seulement au clic).
 *
 * @param array $video   Résultat de missing_blocks_video_parse().
 * @param bool  $privacy Mode confidentialité (youtube-nocookie, Vimeo « dnt »).
 * @param int   $start   Début en secondes.
 * @return string
 */
function missing_blocks_video_embed_url( $video, $privacy = true, $start = 0 ) {
	$start = max( 0, (int) $start );
	if ( 'youtube' === $video['provider'] ) {
		$host = $privacy ? 'https://www.youtube-nocookie.com' : 'https://www.youtube.com';
		$args = array(
			'autoplay' => 1,
			'rel'      => 0,
		);
		if ( $start ) {
			$args['start'] = $start;
		}
		return add_query_arg( $args, $host . '/embed/' . rawurlencode( $video['id'] ) );
	}
	$args = array( 'autoplay' => 1 );
	if ( $video['hash'] ) {
		$args['h'] = $video['hash'];
	}
	if ( $privacy ) {
		$args['dnt'] = 1;
	}
	return add_query_arg( $args, 'https://player.vimeo.com/video/' . rawurlencode( $video['id'] ) ) . ( $start ? '#t=' . $start . 's' : '' );
}

/**
 * Adresse publique de la vidéo (lien de secours sans JavaScript).
 *
 * @param array $video Résultat de missing_blocks_video_parse().
 * @return string
 */
function missing_blocks_video_watch_url( $video ) {
	if ( 'youtube' === $video['provider'] ) {
		return 'https://www.youtube.com/watch?v=' . rawurlencode( $video['id'] );
	}
	return 'https://vimeo.com/' . rawurlencode( $video['id'] ) . ( $video['hash'] ? '/' . rawurlencode( $video['hash'] ) : '' );
}

/**
 * Emplacement de la miniature locale d'une vidéo.
 *
 * @param array $video Résultat de missing_blocks_video_parse().
 * @return array{key:string, dir:string, url:string}|null
 */
function missing_blocks_video_poster_paths( $video ) {
	$uploads = wp_upload_dir( null, false );
	if ( ! empty( $uploads['error'] ) ) {
		return null;
	}
	return array(
		'key' => $video['provider'] . '-' . preg_replace( '/[^A-Za-z0-9_-]/', '', $video['id'] ),
		'dir' => trailingslashit( $uploads['basedir'] ) . 'missing-blocks/video/',
		'url' => trailingslashit( $uploads['baseurl'] ) . 'missing-blocks/video/',
	);
}

/**
 * Miniature locale déjà présente sur le disque (aucun appel réseau, aucun traitement d'image).
 *
 * @param array $video Résultat de missing_blocks_video_parse().
 * @return array{url:string, width:int, height:int, srcset:array}|null
 */
function missing_blocks_video_poster_read( $video ) {
	$p = missing_blocks_video_poster_paths( $video );
	if ( ! $p ) {
		return null;
	}
	foreach ( array( 'webp', 'jpg' ) as $ext ) {
		$file = $p['dir'] . $p['key'] . '.' . $ext;
		if ( ! file_exists( $file ) ) {
			continue;
		}
		$size   = wp_getimagesize( $file );
		$poster = array(
			'url'    => $p['url'] . $p['key'] . '.' . $ext,
			'width'  => (int) ( $size[0] ?? 1280 ),
			'height' => (int) ( $size[1] ?? 720 ),
			'srcset' => array(),
		);
		foreach ( array( 640, 960 ) as $w ) {
			if ( file_exists( $p['dir'] . $p['key'] . '-' . $w . '.' . $ext ) ) {
				$poster['srcset'][ $w ] = $p['url'] . $p['key'] . '-' . $w . '.' . $ext;
			}
		}
		return $poster;
	}
	return null;
}

/**
 * Miniature locale de la vidéo.
 *
 * Au rendu d'une page ($fetch = false), seule une miniature déjà présente est
 * utilisée : si elle manque, son téléchargement est confié à une tâche de fond
 * (WP-Cron) et la vidéo s'affiche en attendant sans miniature. Le téléchargement
 * ($fetch = true) se fait à l'enregistrement du contenu ou dans cette tâche.
 *
 * @param array $video Résultat de missing_blocks_video_parse().
 * @param bool  $fetch Télécharger la miniature si elle manque.
 * @return array{url:string, width:int, height:int, srcset:array}|null
 */
function missing_blocks_video_poster( $video, $fetch = false ) {
	$poster = missing_blocks_video_poster_read( $video );
	if ( $poster ) {
		return $poster;
	}
	if ( ! $fetch ) {
		missing_blocks_video_schedule_poster( $video );
		return null;
	}
	return missing_blocks_video_fetch_poster( $video );
}

/**
 * Confie le téléchargement d'une miniature à WP-Cron (une seule fois).
 *
 * @param array $video Résultat de missing_blocks_video_parse().
 */
function missing_blocks_video_schedule_poster( $video ) {
	$p = missing_blocks_video_poster_paths( $video );
	if ( ! $p || get_transient( 'missing_blocks_vposter_' . md5( $p['key'] ) ) ) {
		return; // Échec récent : on ne retente pas avant 12 h.
	}
	$args = array( $video['provider'], $video['id'], $video['hash'] );
	if ( ! wp_next_scheduled( 'missing_blocks_video_poster_event', $args ) ) {
		wp_schedule_single_event( time(), 'missing_blocks_video_poster_event', $args );
	}
}

add_action( 'missing_blocks_video_poster_event', 'missing_blocks_video_poster_event', 10, 3 );

/**
 * Tâche de fond : télécharge la miniature d'une vidéo.
 *
 * @param string $provider youtube | vimeo.
 * @param string $id       Identifiant.
 * @param string $hash     Clé de vidéo privée Vimeo.
 */
function missing_blocks_video_poster_event( $provider, $id, $hash = '' ) {
	if ( ! in_array( $provider, array( 'youtube', 'vimeo' ), true ) ) {
		return;
	}
	missing_blocks_video_poster(
		array(
			'provider' => $provider,
			'id'       => (string) $id,
			'hash'     => (string) $hash,
			'vertical' => false,
		),
		true
	);
}

add_action( 'save_post', 'missing_blocks_video_posters_on_save', 10, 2 );

/**
 * À l'enregistrement d'un contenu : prépare les miniatures de ses vidéos légères,
 * pour que la page soit complète dès le premier affichage (et dans le cache).
 *
 * @param int     $post_id Contenu.
 * @param WP_Post $post    Contenu.
 */
function missing_blocks_video_posters_on_save( $post_id, $post ) {
	if ( wp_is_post_revision( $post_id ) || wp_is_post_autosave( $post_id ) || ! has_block( 'missing-blocks/lite-video', $post ) ) {
		return;
	}
	$walk = static function ( array $blocks ) use ( &$walk ) {
		foreach ( $blocks as $b ) {
			if ( 'missing-blocks/lite-video' === $b['blockName'] && empty( $b['attrs']['posterId'] ) ) {
				$video = missing_blocks_video_parse( $b['attrs']['url'] ?? '' );
				if ( $video ) {
					missing_blocks_video_poster( $video, true );
				}
			}
			if ( ! empty( $b['innerBlocks'] ) ) {
				$walk( $b['innerBlocks'] );
			}
		}
	};
	$walk( parse_blocks( $post->post_content ) );
}

/**
 * Télécharge, recadre et enregistre la miniature (+ variantes 640 et 960 px).
 *
 * @param array $video Résultat de missing_blocks_video_parse().
 * @return array{url:string, width:int, height:int, srcset:array}|null
 */
function missing_blocks_video_fetch_poster( $video ) {
	$p = missing_blocks_video_poster_paths( $video );
	if ( ! $p ) {
		return null;
	}
	$key  = $p['key'];
	$dir  = $p['dir'];
	$fail = 'missing_blocks_vposter_' . md5( $key );
	if ( get_transient( $fail ) ) {
		return null;
	}

	$candidates = array();
	if ( 'youtube' === $video['provider'] ) {
		foreach ( array( 'maxresdefault', 'sddefault', 'hqdefault' ) as $size ) {
			$candidates[] = 'https://i.ytimg.com/vi/' . rawurlencode( $video['id'] ) . '/' . $size . '.jpg';
		}
	} else {
		$oembed = wp_safe_remote_get(
			add_query_arg(
				array(
					'url'   => rawurlencode( missing_blocks_video_watch_url( $video ) ),
					'width' => 1280,
				),
				'https://vimeo.com/api/oembed.json'
			),
			array( 'timeout' => 5 )
		);
		$data   = json_decode( (string) wp_remote_retrieve_body( $oembed ), true );
		if ( ! empty( $data['thumbnail_url'] ) ) {
			$candidates[] = $data['thumbnail_url'];
		}
	}

	// wp_tempnam() n'est chargée d'office qu'en administration.
	require_once ABSPATH . 'wp-admin/includes/file.php';

	foreach ( $candidates as $remote ) {
		$response = wp_safe_remote_get( $remote, array( 'timeout' => 5 ) );
		$body     = wp_remote_retrieve_body( $response );
		$type     = (string) wp_remote_retrieve_header( $response, 'content-type' );
		// YouTube renvoie une image grise de 120 px quand une taille n'existe pas.
		if ( 200 !== wp_remote_retrieve_response_code( $response ) || 0 !== strpos( $type, 'image/' ) || strlen( $body ) < 3000 ) {
			continue;
		}
		$tmp = wp_tempnam( $key );
		if ( ! $tmp || false === file_put_contents( $tmp, $body ) ) { // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_file_put_contents -- fichier temporaire.
			continue;
		}
		$editor = wp_get_image_editor( $tmp );
		if ( is_wp_error( $editor ) ) {
			wp_delete_file( $tmp );
			continue;
		}
		// Miniatures YouTube de secours (sddefault / hqdefault) : 4:3 avec bandes noires
		// intégrées autour d'une image 16:9. On garde la bande centrale 16:9.
		$dims = $editor->get_size();
		if ( 'youtube' === $video['provider'] && abs( $dims['height'] / max( 1, $dims['width'] ) - 0.75 ) < 0.01 ) {
			$crop_h = (int) round( $dims['width'] * 9 / 16 );
			$editor->crop( 0, (int) ( ( $dims['height'] - $crop_h ) / 2 ), $dims['width'], $crop_h );
		}
		$editor->resize( 1280, 0 );
		$editor->set_quality( 82 );
		wp_mkdir_p( $dir );
		$webp  = wp_image_editor_supports( array( 'mime_type' => 'image/webp' ) );
		$ext   = $webp ? 'webp' : 'jpg';
		$main  = $dir . $key . '.' . $ext;
		$saved = $editor->save( $main, $webp ? 'image/webp' : 'image/jpeg' );
		wp_delete_file( $tmp );
		if ( is_wp_error( $saved ) ) {
			continue;
		}

		// Variantes 640 et 960 px pour les mobiles.
		$width = (int) ( $saved['width'] ?? 1280 );
		foreach ( array( 640, 960 ) as $w ) {
			if ( $width <= $w + 60 ) {
				continue;
			}
			$variant = wp_get_image_editor( $main );
			if ( ! is_wp_error( $variant ) ) {
				$variant->resize( $w, 0 );
				$variant->set_quality( 78 );
				$variant->save( $dir . $key . '-' . $w . '.' . $ext );
			}
		}
		return missing_blocks_video_poster_read( $video );
	}

	set_transient( $fail, 1, 12 * HOUR_IN_SECONDS );
	return null;
}
