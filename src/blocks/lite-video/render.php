<?php
/**
 * Rendu serveur — Vidéo légère.
 *
 * Une miniature et un lien « Lire » : le lecteur YouTube / Vimeo n'est créé
 * qu'au clic. Sans JavaScript, le lien ouvre la vidéo sur la plateforme.
 *
 * @package MissingBlocks
 *
 * @var array    $attributes Attributs du bloc.
 * @var string   $content    Non utilisé.
 * @var WP_Block $block      Instance du bloc.
 */

defined( 'ABSPATH' ) || exit;

$missing_blocks_video = missing_blocks_video_parse( $attributes['url'] ?? '' );
if ( ! $missing_blocks_video ) {
	return;
}

$missing_blocks_title = trim( wp_strip_all_tags( (string) ( $attributes['title'] ?? '' ) ) );
$missing_blocks_name  = '' !== $missing_blocks_title ? $missing_blocks_title : __( 'Video', 'judela-content-blocks' );
$missing_blocks_ratio = in_array( $attributes['ratio'] ?? '', array( '16/9', '4/3', '1/1', '9/16', '21/9' ), true ) ? $attributes['ratio'] : '16/9';
$missing_blocks_embed = missing_blocks_video_embed_url( $missing_blocks_video, ! empty( $attributes['privacy'] ), (int) ( $attributes['start'] ?? 0 ) );
$missing_blocks_watch = missing_blocks_video_watch_url( $missing_blocks_video );
$missing_blocks_pill  = 'pill' === ( $attributes['playStyle'] ?? 'circle' );
$missing_blocks_dur   = trim( wp_strip_all_tags( (string) ( $attributes['duration'] ?? '' ) ) );

// Miniature : image choisie, sinon copie locale de la miniature de la plateforme.
// Chargement décidé par WordPress, comme pour ses propres images : prioritaire si la
// vidéo est en haut de page (bonne image LCP), différé plus bas.
$missing_blocks_sizes = '(max-width: 1200px) 100vw, 1200px';
$missing_blocks_img   = '';
if ( ! empty( $attributes['posterId'] ) ) {
	$missing_blocks_img = wp_get_attachment_image(
		(int) $attributes['posterId'],
		'large',
		false,
		array(
			'class' => 'mb-video__img',
			'alt'   => '',
			'sizes' => $missing_blocks_sizes,
		)
	);
}
if ( ! $missing_blocks_img ) {
	$missing_blocks_poster = missing_blocks_video_poster( $missing_blocks_video );
	if ( $missing_blocks_poster ) {
		// Pas de loading / fetchpriority ici : WordPress les ajoute au rendu du contenu
		// (wp_filter_content_tags), selon la position de l'image dans la page.
		$missing_blocks_set = array();
		foreach ( $missing_blocks_poster['srcset'] as $missing_blocks_w => $missing_blocks_u ) {
			$missing_blocks_set[] = esc_url( $missing_blocks_u ) . ' ' . (int) $missing_blocks_w . 'w';
		}
		$missing_blocks_set[] = esc_url( $missing_blocks_poster['url'] ) . ' ' . (int) $missing_blocks_poster['width'] . 'w';
		$missing_blocks_img   = sprintf(
			'<img class="mb-video__img" src="%1$s"%2$s width="%3$d" height="%4$d" alt="" />',
			esc_url( $missing_blocks_poster['url'] ),
			count( $missing_blocks_set ) > 1 ? ' srcset="' . implode( ', ', $missing_blocks_set ) . '" sizes="' . esc_attr( $missing_blocks_sizes ) . '"' : '',
			$missing_blocks_poster['width'],
			$missing_blocks_poster['height']
		);
	}
}

$missing_blocks_play_icon = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
$missing_blocks_play      = $missing_blocks_pill
	? '<span class="mb-video__play mb-video__play--pill">' . $missing_blocks_play_icon . '<span>' . esc_html__( 'Play', 'judela-content-blocks' ) . ( '' !== $missing_blocks_dur ? ' · ' . esc_html( $missing_blocks_dur ) : '' ) . '</span></span>'
	: '<span class="mb-video__play">' . $missing_blocks_play_icon . '</span>' . ( '' !== $missing_blocks_dur ? '<span class="mb-video__duration">' . esc_html( $missing_blocks_dur ) . '</span>' : '' );

$missing_blocks_extra = array(
	'class' => implode(
		' ',
		array_filter(
			array(
				'mb-video',
				'mb-accent--' . sanitize_html_class( $attributes['accent'] ?? 'royal' ),
				$missing_blocks_img ? '' : 'has-no-poster',
			)
		)
	),
	'style' => '--mb-ratio:' . $missing_blocks_ratio . ';',
);

echo wp_kses(
	sprintf(
		'<figure %1$s><div class="mb-video__frame" data-mb-video="%2$s" data-mb-title="%3$s"><a class="mb-video__poster" href="%4$s" aria-label="%5$s">%6$s<span class="mb-video__shade" aria-hidden="true"></span>%7$s%8$s</a></div></figure>',
		get_block_wrapper_attributes( $missing_blocks_extra ),
		esc_url( $missing_blocks_embed ),
		esc_attr( $missing_blocks_name ),
		esc_url( $missing_blocks_watch ),
		/* translators: %s: titre de la vidéo. */
		esc_attr( sprintf( __( 'Play the video: %s', 'judela-content-blocks' ), $missing_blocks_name ) ),
		$missing_blocks_img,
		! empty( $attributes['showTitle'] ) && '' !== $missing_blocks_title ? '<span class="mb-video__title" aria-hidden="true">' . esc_html( $missing_blocks_title ) . '</span>' : '',
		$missing_blocks_play
	),
	missing_blocks_allowed_html()
);
