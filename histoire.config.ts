import { defineConfig } from 'histoire'
import { HstVue } from '@histoire/plugin-vue'

export default defineConfig({
    plugins: [
        HstVue(),
    ],
    // Tu môžeš neskôr pridať konfiguráciu pre tvoje Pokémon/Medieval témy v galérii
    setupFile: '/src/histoire-setup.ts',
})