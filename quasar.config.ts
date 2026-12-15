import { fileURLToPath } from 'node:url';

import { defineConfig } from '#q-app';

export default defineConfig(({ dev }) => {
  return {
    boot: ['init', 'pwa-update'],

    css: ['app.scss'],

    extras: ['material-icons'],

    sourceFiles: {
      pwaRegisterServiceWorker: 'src-pwa/register-service-worker'
    },

    build: {
      env: {
        clientPrefix: 'VITE_',
        file: dev
          ? ['.env.development', '.env.development.local']
          : ['.env.production', '.env.production.local'],
        filter(defines) {
          // Preserve Vite's string values for the app's public configuration.
          for (const [key, value] of Object.entries(defines)) {
            if (key.startsWith('import.meta.env.VITE_') && !value.startsWith('"')) {
              defines[key] = JSON.stringify(value);
            }
          }
          return defines;
        }
      },

      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari14'],
        node: 'node22'
      },

      typescript: {
        strict: true,
        vueShim: true
      },

      vueOptionsAPI: true,
      vueRouterMode: 'history',

      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },

    devServer: {
      host: '0.0.0.0',
      open: false
    },

    framework: {
      config: {
        brand: {
          primary: '#f97316',
          secondary: '#16a34a',
          accent: '#0f172a',
          positive: '#16a34a',
          warning: '#f59e0b',
          negative: '#dc2626'
        },
        notify: {
          position: 'top-right',
          timeout: 3500
        }
      },

      plugins: ['Dialog', 'Loading', 'Notify']
    },

    animations: [],

    pwa: {
      workboxMode: 'GenerateSW',
      injectPwaMetaTags: true,
      swFilename: 'sw.js',
      manifestFilename: 'manifest.json',
      useCredentialsForManifestTag: false
    }
  };
});
