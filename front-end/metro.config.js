// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Désactive package exports pour éviter les problèmes de résolution
config.resolver.unstable_enablePackageExports = false;

// Force Axios à utiliser la version browser (pas node)
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Redirige axios vers la version browser
  if (moduleName === 'axios') {
    return {
      filePath: path.resolve(__dirname, 'node_modules/axios/dist/browser/axios.cjs'),
      type: 'sourceFile',
    };
  }

  // Utilise la résolution par défaut pour le reste
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;