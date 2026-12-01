import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
	plugins: [vue()],
	define: {
		'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'production'),
		'VERSION': '"3.4.5"',
	},

	build: {
		target: "baseline-widely-available",
		lib: {
			entry: path.resolve(import.meta.dirname, 'src/app.js'),
			name: 'Snowstorm',
			formats: ['iife'],
			fileName: () => 'app.js',
		},

		cssCodeSplit: false,
		assetsInlineLimit: Number.MAX_SAFE_INTEGER,

		rollupOptions: {
			output: {
				codeSplitting: false,
				inlineDynamicImports: true
			}
		}
	}
})