/**
 * Logo Showcase — bouton pause / lecture du bandeau (Interactivity API).
 */
import { store, getContext } from '@wordpress/interactivity';

store( 'missing-blocks/logos', {
	state: {
		get pausedAttr() {
			return getContext().paused ? 'true' : 'false';
		},
	},
	actions: {
		toggle() {
			const ctx = getContext();
			ctx.paused = ! ctx.paused;
		},
	},
} );
