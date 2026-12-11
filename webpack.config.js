/**
 * Config webpack de @wordpress/scripts + résolution des dépendances depuis
 * ce dossier : permet de compiler aussi ../missing-blocks-pro (npm run build:pro)
 * sans second node_modules.
 *
 * Code partagé : `import { ACCENTS } from '@missing-blocks/shared/options'`
 * pointe vers src/shared/ de l'extension gratuite, dont Pro dépend déjà
 * (dépendance vérifiée au démarrage de Pro). Le code est intégré au build de Pro.
 */
const path = require( 'path' );
const defaults = require( '@wordpress/scripts/config/webpack.config' );

const SHARED = path.resolve( __dirname, 'src/shared' );

const withLocalModules = ( config ) => ( {
	...config,
	resolve: {
		...config.resolve,
		alias: {
			...( config.resolve?.alias || {} ),
			'@missing-blocks/shared': SHARED,
		},
		modules: [ path.resolve( __dirname, 'node_modules' ), 'node_modules' ],
	},
	resolveLoader: {
		...( config.resolveLoader || {} ),
		modules: [ path.resolve( __dirname, 'node_modules' ), 'node_modules' ],
	},
} );

module.exports = Array.isArray( defaults ) ? defaults.map( withLocalModules ) : withLocalModules( defaults );
