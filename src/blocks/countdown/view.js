/**
 * Compte à rebours — mise à jour chaque seconde (~1 Ko).
 * La logique est partagée avec le compte à rebours evergreen (shared/countdown-run).
 */
import { runCountdowns } from '../../shared/countdown-run';

runCountdowns(
	[ ...document.querySelectorAll( '.mb-countdown[data-mb-end]' ) ].map(
		( el ) => ( {
			el,
			end: Number( el.dataset.mbEnd ),
			expire: el.dataset.mbExpire,
		} )
	)
);
