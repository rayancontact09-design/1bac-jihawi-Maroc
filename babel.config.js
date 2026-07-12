module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['.'],
          alias: {
            '@/app': './app',
            '@/components': './components',
            '@/features': './features',
            '@/hooks': './hooks',
            '@/services': './services',
            '@/storage': './storage',
            '@/constants': './constants',
            '@/utils': './utils',
            '@/types': './types',
            '@/data': './data',
            '@/models': './models',
            '@/repositories': './repositories',
            '@/navigation': './navigation',
            '@/theme': './theme',
            '@/assets': './assets',
            '@': '.',
          },
        },
      ],
      // Reanimated plugin must be listed last.
      'react-native-reanimated/plugin',
    ],
  };
};
