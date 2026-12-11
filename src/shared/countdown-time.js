/**
 * Compte à rebours — découpage du temps restant (partagé éditeur / front).
 */

/**
 * Découpe un temps restant en unités. Sans les jours, les heures cumulent.
 *
 * @param {number}  ms       Millisecondes restantes.
 * @param {boolean} showDays Afficher les jours.
 * @return {{d:number,h:number,m:number,s:number}} Valeurs entières.
 */
export const split = ( ms, showDays ) => {
	const left = Math.max( 0, Math.floor( ms / 1000 ) );
	const d = showDays ? Math.floor( left / 86400 ) : 0;
	const rest = left - d * 86400;
	return {
		d,
		h: Math.floor( rest / 3600 ),
		m: Math.floor( ( rest % 3600 ) / 60 ),
		s: rest % 60,
	};
};

/**
 * Valeur affichée : les jours tels quels, les autres unités sur 2 chiffres.
 *
 * @param {string} unit  d, h, m ou s.
 * @param {number} value Valeur entière.
 * @return {string} Texte affiché.
 */
export const pad = ( unit, value ) =>
	unit === 'd' ? String( value ) : String( value ).padStart( 2, '0' );
