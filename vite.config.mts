import { fileURLToPath, URL } from 'node:url'
import Vue from '@vitejs/plugin-vue'
import Fonts from 'unplugin-fonts/vite'
import { defineConfig } from 'vite'
import Vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
import fs from 'fs'
import selfsigned from 'selfsigned'

const attrs = [{ name: 'commonName', value: 'localhost' }];

async function ensureCerts() {
  if (!fs.existsSync('server.key') || !fs.existsSync('server.cert')) {
    const pems = await selfsigned.generate(attrs);

    fs.writeFileSync('server.key', pems.private);
    fs.writeFileSync('server.cert', pems.cert);
  }
}

await ensureCerts();

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    Vue({
      template: { transformAssetUrls },
    }),
    // https://github.com/vuetifyjs/vuetify-loader/tree/master/packages/vite-plugin#readme
    Vuetify({
      autoImport: true,
      styles: {
        configFile: 'src/styles/settings.scss',
      },
    }),
    Fonts({
      fontsource: {
        families: [
          {
            name: 'Roboto',
            weights: [100, 300, 400, 500, 700, 900],
            styles: ['normal', 'italic'],
          },
        ],
      },
    }),
  ],
  define: { 'process.env': {} },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('src', import.meta.url)),
    },
    extensions: [
      '.js',
      '.json',
      '.jsx',
      '.mjs',
      '.ts',
      '.tsx',
      '.vue',
    ],
  },
  server: {
    host:'localhost', //nuevo
    https: {
      key: fs.readFileSync('server.key'),
      cert: fs.readFileSync('server.cert')
    },
    port: 3000,
  },
})
