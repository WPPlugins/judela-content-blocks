/**
 * Chiffres clés — compteur animé à l'arrivée à l'écran (~0,7 Ko).
 * Sans ce script ou avec « réduire les animations », les valeurs finales restent affichées.
 */
const nums = document.querySelectorAll( '.mb-stats__num[data-mb-count]' );
const reduce = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

/**
 * Analyse un nombre affiché : « 1 200,5 » → { n: 1200.5, decimals: 1, sep: ' ', dec: ',' }.
 *
 * @param {string} raw Valeur telle qu'écrite dans le bloc.
 * @return {Object} Nombre, décimales et séparateurs.
 */
const parse = ( raw ) => {
	const text = raw.trim();
	const m = text.match( /^(.*?)([.,])(\d{1,2})$/ );
	// Un séparateur suivi de 3 chiffres est un séparateur de milliers (1.200 / 1,200).
	const dec = m && ! /^\d{3}$/.test( m[ 3 ] ) ? m[ 2 ] : '';
	const intPart = dec ? m[ 1 ] : text;
	const decimals = dec ? m[ 3 ].length : 0;
	const sep = ( intPart.match( /[^\d]/ ) || [ '' ] )[ 0 ];
	const n = parseFloat(
		intPart.replace( /[^\d]/g, '' ) + ( dec ? '.' + m[ 3 ] : '' )
	);
	return { n, decimals, sep, dec };
};

const format = ( value, { decimals, sep, dec } ) => {
	const [ i, d ] = value.toFixed( decimals ).split( '.' );
	const grouped = sep ? i.replace( /\B(?=(\d{3})+(?!\d))/g, sep ) : i;
	return d ? grouped + dec + d : grouped;
};

if ( nums.length && ! reduce && 'IntersectionObserver' in window ) {
	const run = ( el ) => {
		const target = el.dataset.mbCount;
		const spec = parse( target );
		if ( ! Number.isFinite( spec.n ) || spec.n === 0 ) {
			return;
		}
		const duration = 1600;
		const start = performance.now();
		const tick = ( now ) => {
			const t = Math.min( 1, ( now - start ) / duration );
			const eased = 1 - Math.pow( 1 - t, 3 );
			el.textContent = t < 1 ? format( spec.n * eased, spec ) : target;
			if ( t < 1 ) {
				window.requestAnimationFrame( tick );
			}
		};
		// Réserve la largeur finale : pas de saut de mise en page pendant le comptage.
		el.style.minWidth = el.getBoundingClientRect().width + 'px';
		el.textContent = format( 0, spec );
		window.requestAnimationFrame( tick );
	};

	const observer = new window.IntersectionObserver(
		( entries ) =>
			entries.forEach( ( e ) => {
				if ( e.isIntersecting ) {
					observer.unobserve( e.target );
					run( e.target );
				}
			} ),
		{ threshold: 0.6 }
	);
	nums.forEach( ( el ) => observer.observe( el ) );
}
