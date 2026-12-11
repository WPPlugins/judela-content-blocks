/**
 * Vidéo légère — crée le lecteur au clic (~0,6 Ko).
 * Survol ou focus : pré-connexion au lecteur pour un démarrage plus rapide.
 */
document
	.querySelectorAll( '.mb-video__frame[data-mb-video]' )
	.forEach( ( frame ) => {
		const link = frame.querySelector( '.mb-video__poster' );
		if ( ! link ) {
			return;
		}

		let warmed = false;
		const warm = () => {
			if ( warmed ) {
				return;
			}
			warmed = true;
			const hint = document.createElement( 'link' );
			hint.rel = 'preconnect';
			hint.href = new URL( frame.dataset.mbVideo ).origin;
			document.head.append( hint );
		};
		link.addEventListener( 'pointerenter', warm, { once: true } );
		link.addEventListener( 'focus', warm, { once: true } );

		link.addEventListener( 'click', ( event ) => {
			// Ctrl / Cmd / Maj + clic : comportement normal du lien (nouvel onglet…).
			if (
				event.metaKey ||
				event.ctrlKey ||
				event.shiftKey ||
				event.button !== 0
			) {
				return;
			}
			event.preventDefault();
			const iframe = document.createElement( 'iframe' );
			iframe.className = 'mb-video__iframe';
			iframe.src = frame.dataset.mbVideo;
			iframe.title = frame.dataset.mbTitle || '';
			iframe.allow =
				'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';
			iframe.allowFullscreen = true;
			iframe.referrerPolicy = 'strict-origin-when-cross-origin';
			frame.classList.add( 'is-playing' );
			link.replaceWith( iframe );
			iframe.focus();
		} );
	} );
