/**
 * Comptes à rebours — mise à jour chaque seconde (partagé : bloc gratuit et
 * compte à rebours evergreen de Pro).
 *
 * Le temps restant est recalculé à chaque tic depuis l'horloge (pas de dérive,
 * onglet en arrière-plan sans effet). À l'échéance : message, masquage ou zéros,
 * selon le réglage — y compris si la page HTML vient d'un cache.
 */
import { split, pad } from './countdown-time';

const finish = ( t ) => {
	const { el, expire } = t;
	el.classList.add( 'is-expired' );
	if ( expire === 'hide' ) {
		el.hidden = true;
	} else if ( expire === 'message' ) {
		el.querySelectorAll(
			'.mb-countdown__units, .mb-countdown__label'
		).forEach( ( n ) => ( n.hidden = true ) );
		el.querySelector( '.mb-countdown__expired' ).hidden = false;
	}
};

const update = ( t, now ) => {
	const left = t.end - now;
	const parts = split(
		left,
		t.units.some( ( u ) => u.key === 'd' )
	);
	t.units.forEach( ( u ) => {
		const text = pad( u.key, parts[ u.key ] );
		if ( u.num.textContent !== text ) {
			u.num.textContent = text;
		}
		if ( u.name ) {
			u.name.textContent =
				parts[ u.key ] === 1 ? u.name.dataset.one : u.name.dataset.many;
		}
	} );
	if ( left <= 0 ) {
		t.done = true;
		finish( t );
	}
};

/**
 * Lance les comptes à rebours.
 *
 * @param {Array<{el:HTMLElement,end:number,expire:string}>} items Bloc, fin (ms), comportement à l'échéance.
 */
export const runCountdowns = ( items ) => {
	const timers = items
		.filter( ( t ) => Number.isFinite( t.end ) && t.end > 0 )
		.map( ( t ) => ( {
			...t,
			units: [ ...t.el.querySelectorAll( '.mb-countdown__unit' ) ].map(
				( u ) => ( {
					key: u.dataset.unit,
					num: u.querySelector( '.mb-countdown__num' ),
					name: u.querySelector( '.mb-countdown__name[data-one]' ),
				} )
			),
		} ) );

	const tick = () => {
		const now = Date.now();
		timers.forEach( ( t ) => ! t.done && update( t, now ) );
		if ( timers.some( ( t ) => ! t.done ) ) {
			// Calé sur le début de la seconde suivante.
			window.setTimeout( tick, 1000 - ( Date.now() % 1000 ) + 10 );
		}
	};

	if ( timers.length ) {
		tick();
	}
};
