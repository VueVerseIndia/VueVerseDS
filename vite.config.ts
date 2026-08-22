import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import dts from 'vite-plugin-dts'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const isLibBuild = command === 'build'

  return {
    plugins: [
      vue(),
      ...(isLibBuild ? [] : [vueDevTools()]),
      ...(isLibBuild
        ? [
            dts({
              tsconfigPath: './tsconfig.build.json',
              entryRoot: 'src',
              insertTypesEntry: true,
              cleanVueFileName: true,
              staticImport: true,
              copyDtsFiles: true,
            }),
          ]
        : []),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    publicDir: isLibBuild ? false : 'public',
    build: isLibBuild
      ? {
          lib: {
            entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
            name: 'VueVerseDS',
            formats: ['es', 'cjs'],
            fileName: (format) =>
              format === 'es' ? 'vue-verse-ds.js' : 'vue-verse-ds.cjs',
          },
          rollupOptions: {
            external: ['vue'],
            output: {
              globals: {
                vue: 'Vue',
              },
              assetFileNames: 'vue-verse-ds.[ext]',
            },
          },
          cssCodeSplit: false,
          emptyOutDir: true,
        }
      : undefined,
  }
})
