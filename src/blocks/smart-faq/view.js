/**
 * Smart FAQ — recherche instantanée, filtres, liens directs (Interactivity API).
 */
import { store, getContext, getElement } from '@wordpress/interactivity';

// Même normalisation que le PHP : minuscules, sans accents, espaces réduits.
const normalize = ( s ) =>
	String( s || '' )
		.normalize( 'NFD' )
		.replace( /[̀-ͯ]/g, '' )
		.toLowerCase()
		.replace( /\s+/g, ' ' )
		.trim();

const matches = ( item, ctx ) => {
	if ( ctx.cat && item.c !== ctx.cat ) {
		return false;
	}
	const q = normalize( ctx.query );
	return ! q || q.split( ' ' ).every( ( word ) => item.t.includes( word ) );
};

const { state } = store( 'missing-blocks/faq', {
	state: {
		get isVisible() {
			const ctx = getContext();
			const item = ctx.items[ ctx.index ];
			return item ? matches( item, ctx ) : true;
		},
		get visibleCount() {
			const ctx = getContext();
			return ctx.items.filter( ( item ) => matches( item, ctx ) ).length;
		},
		get noResults() {
			return state.visibleCount === 0;
		},
		get countText() {
			const ctx = getContext();
			if ( ! ctx.query && ! ctx.cat ) {
				return '';
			}
			const n = state.visibleCount;
			return ( n > 1 ? ctx.many : ctx.one ).replace( '%d', n );
		},
		get catPressed() {
			const ctx = getContext();
			return ctx.cat === ctx.value ? 'true' : 'false';
		},
	},
	actions: {
		search( event ) {
			getContext().query = event.target.value;
		},
		filter() {
			const ctx = getContext();
			ctx.cat = ctx.value;
		},
	},
	callbacks: {
		// Lien direct (#question) : ouvre et fait défiler jusqu'à la question.
		openFromHash() {
			const { ref } = getElement();
			const open = () => {
				const id = decodeURIComponent(
					window.location.hash.slice( 1 )
				);
				if ( ! id ) {
					return;
				}
				const target = ref.querySelector(
					`details[id="${ window.CSS.escape( id ) }"]`
				);
				if ( target ) {
					target.open = true;
					target.scrollIntoView( { block: 'center' } );
					target
						.querySelector( 'summary' )
						?.focus( { preventScroll: true } );
				}
			};
			open();
			window.addEventListener( 'hashchange', open );
		},
	},
} );
