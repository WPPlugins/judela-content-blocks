/**
 * Before / After — interactions (Interactivity API, module ES, ~1 ko).
 */
import { store, getContext, getElement } from '@wordpress/interactivity';

const clamp = ( v ) => Math.max( 0, Math.min( 100, v ) );

store( 'missing-blocks/before-after', {
	actions: {
		// Glisser / clavier / tactile : géré par l'input range natif.
		move( event ) {
			getContext().pos = clamp( Number( event.target.value ) );
		},
		// Option « suivre la souris » (pointeur souris uniquement).
		follow( event ) {
			const ctx = getContext();
			if ( ! ctx.follow || event.pointerType !== 'mouse' ) {
				return;
			}
			const { ref } = getElement();
			const r = ref.getBoundingClientRect();
			const p = ctx.vertical
				? ( event.clientY - r.top ) / r.height
				: ( event.clientX - r.left ) / r.width;
			ctx.pos = clamp( Math.round( p * 1000 ) / 10 );
		},
	},
	callbacks: {
		// Répercute la position sur la variable CSS et l'input.
		sync() {
			const ctx = getContext();
			const { ref } = getElement();
			ref.style.setProperty( '--mb-pos', `${ ctx.pos }%` );
			const input = ref.querySelector( '.mb-ba__range' );
			if ( input ) {
				if ( Number( input.value ) !== ctx.pos ) {
					input.value = ctx.pos;
				}
				const pct = Math.round( ctx.pos );
				input.setAttribute(
					'aria-valuetext',
					`${ pct } % ${ ctx.before } · ${ 100 - pct } % ${
						ctx.after
					}`
				);
			}
		},
	},
} );
