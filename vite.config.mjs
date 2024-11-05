import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import autoprefixer from 'autoprefixer'

export default defineConfig(() => {
  return {
    base: '/',
    build: {
      outDir: 'build',
      commonjsOptions: {
        include: [/swagger-ui-react/, /node_modules/],
      },
    },
    css: {
      postcss: './postcss.config.js',
    },
    esbuild: {
      loader: 'jsx',
      include: /src\/.*\.jsx?$/,
      exclude: [],
    },
    optimizeDeps: {
      force: true,
      include: ['swagger-ui-react'],
      esbuildOptions: {
        loader: {
          '.js': 'jsx',
        },
      },
    },
    plugins: [
      react({
        babel: {
          presets: ['jotai/babel/preset'],
        },
      }),
    ],
    resolve: {
      alias: [
        {
          find: '@src',
          replacement: path.resolve(__dirname, 'src'),
        },
        {
          find: 'src/',
          replacement: `${path.resolve(__dirname, 'src')}/`,
        },
        {
          find: 'swagger-ui-react',
          replacement: path.resolve(__dirname, 'node_modules/swagger-ui-react'),
        },
      ],
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.scss'],
    },
    server: {
      port: 3000,
      proxy: {
        // https://vitejs.dev/config/server-options.html
      },
    },
  }
})
