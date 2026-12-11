/**
 * Avis clients — flèches du carrousel (~0,5 Ko). Le défilement lui-même est natif.
 */
document.querySelectorAll( '.mb-testi--carousel' ).forEach( ( root ) => {
	const viewport = root.querySelector( '.mb-testi__viewport' );
	const nav = root.querySelector( '.mb-testi__nav' );
	const [ prev, next ] = root.querySelectorAll( '.mb-testi__btn' );
	if ( ! viewport || ! nav || ! prev || ! next ) {
		return;
	}
	const step = () => {
		const item = viewport.querySelector( '.mb-testi__item' );
		const gap =
			parseFloat(
				window.getComputedStyle( viewport.firstElementChild ).columnGap
			) || 0;
		return item
			? item.getBoundingClientRect().width + gap
			: viewport.clientWidth;
	};
	const update = () => {
		const max = viewport.scrollWidth - viewport.clientWidth - 2;
		nav.hidden = max <= 0;
		prev.disabled = viewport.scrollLeft <= 2;
		next.disabled = viewport.scrollLeft >= max;
	};
	const reduce = window.matchMedia(
		'(prefers-reduced-motion: reduce)'
	).matches;
	root.querySelectorAll( '.mb-testi__btn' ).forEach( ( btn ) =>
		btn.addEventListener( 'click', () =>
			viewport.scrollBy( {
				left: step() * Number( btn.dataset.dir ),
				behavior: reduce ? 'auto' : 'smooth',
			} )
		)
	);
	viewport.addEventListener( 'scroll', update, { passive: true } );
	window.addEventListener( 'resize', update );
	update();
} );
