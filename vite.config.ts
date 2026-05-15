import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'url';

export default defineConfig({
    plugins: [react()],
    base: './',
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
            '@data': fileURLToPath(new URL('./data', import.meta.url)),
        },
    },
    build: {
        outDir: 'docs',
        emptyOutDir: true,
    },
});
