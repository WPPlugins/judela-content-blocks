/**
 * Sommaire — surligne la section en cours de lecture (optionnel, ~0,5 Ko).
 * Sans ce script, le sommaire reste entièrement fonctionnel.
 */
const navs = document.querySelectorAll( '.mb-toc[data-mb-spy]' );

if ( navs.length && 'IntersectionObserver' in window ) {
	navs.forEach( ( nav ) => {
		const pairs = [];
		nav.querySelectorAll( 'a.mb-toc__link' ).forEach( ( link ) => {
			const target = document.getElementById(
				decodeURIComponent( link.hash.slice( 1 ) )
			);
			if ( target ) {
				pairs.push( [ target, link ] );
			}
		} );
		if ( ! pairs.length ) {
			return;
		}
		const linkOf = new Map( pairs );
		let current = null;
		const setActive = ( link ) => {
			if ( link === current ) {
				return;
			}
			current?.removeAttribute( 'aria-current' );
			link?.setAttribute( 'aria-current', 'location' );
			current = link;
		};

		// Bande de lecture : le haut de la fenêtre (sous l'en-tête) jusqu'au tiers.
		const seen = new Set();
		const observer = new window.IntersectionObserver(
			( entries ) => {
				entries.forEach( ( e ) =>
					e.isIntersecting
						? seen.add( e.target )
						: seen.delete( e.target )
				);
				if ( seen.size ) {
					// Le premier titre visible dans la bande, dans l'ordre du document.
					const first = pairs.find( ( [ t ] ) => seen.has( t ) );
					setActive( first && linkOf.get( first[ 0 ] ) );
				}
			},
			{ rootMargin: '-80px 0px -66% 0px' }
		);
		pairs.forEach( ( [ target ] ) => observer.observe( target ) );
	} );
}
