import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import babel from '@rolldown/plugin-babel'

import paths from './src/constants/paths.js';

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        babel({
            presets: [reactCompilerPreset()],
        }),
    ],
    resolve: {
        alias: {
            ...paths.reduce((acc, cur) => ({
                ...acc,
                [cur]: `/${cur == "src" ? cur : `src/${cur}`}`,
            }), "")
        }
    }
})
