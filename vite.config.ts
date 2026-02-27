import { defineConfig, loadEnv } from 'vite'
import * as path from 'path'

export default defineConfig(({ command, mode }) => {
  return {
    root: 'src/frontend',
    plugins: [],
    // Настройки сборки
    build: {
      outDir: 'public',
      sourcemap: false,
      minify: 'terser',
      rollupOptions: {
        input: {
          client: path.resolve(__dirname, 'src/frontend/client.ts'),
        },
        output: {
          entryFileNames: 'client.js',
          chunkFileNames: '[name].js',
          assetFileNames: (assetInfo) => {
            // Для CSS файлов
            if (assetInfo.name && assetInfo.name.endsWith('.css')) {
              return 'styles.css'
            }
            // Для остальных ассетов (изображения, шрифты и т.д.)
            return 'assets/[name].[ext]'
          }
        }
      }
    },
    // Можно определить дополнительные переменные
    define: {
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
      __BUILD_TIME__: JSON.stringify(new Date().toISOString())
    },
  }
})