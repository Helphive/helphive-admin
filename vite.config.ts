import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';
import { schemeCss } from './src/theme/tokens.ts';
import { bootScript } from './src/theme/schemeBoot.ts';

// Puts the colour tokens (light and dark CSS variables) and the scheme boot script into <head>, so the
// first paint already has the right scheme and colours. Both come from src/theme, the single source.
const colorScheme = (): Plugin => ({
    name: 'helphive-color-scheme',
    transformIndexHtml: () => [
        { tag: 'style', attrs: { id: 'hh-tokens' }, children: schemeCss(), injectTo: 'head' },
        { tag: 'script', children: bootScript, injectTo: 'head' },
    ],
});

export default defineConfig({
    plugins: [react(), colorScheme()],
    resolve: {
        alias: { '@': path.resolve(import.meta.dirname, './src') },
    },
    server: { port: 3001 },
    preview: { port: 3001 },
    build: {
        outDir: 'dist',
        sourcemap: true,
        // ECharts (about 560 kB minified) is its own chunk, loaded only with chart pages.
        chunkSizeWarningLimit: 650,
        rolldownOptions: {
            output: {
                // Long-lived vendor chunks: app code changes far more often than these.
                codeSplitting: {
                    groups: [
                        { name: 'echarts', test: /node_modules[\\/](echarts|zrender|tslib)[\\/]/ },
                        {
                            name: 'mui',
                            test: /node_modules[\\/](@mui|@emotion|@popperjs|react-transition-group|stylis)/,
                        },
                        { name: 'icons', test: /node_modules[\\/]@phosphor-icons[\\/]/ },
                        {
                            name: 'react',
                            test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-redux|redux|@reduxjs|reselect|immer|use-sync-external-store)[\\/]/,
                            // Claimed first: the other groups depend on React and must not absorb it.
                            priority: 1,
                        },
                    ],
                },
            },
        },
    },
});
