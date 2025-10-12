// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
// export default defineConfig({
//   vite: {
//     plugins: [tailwindcss()],
//     css: {
//         preprocessorOptions {
//             css: {
//           additionalData: `@import "./src/styles/global.css";`,
//             },
//         },
//     }
//   }
// });

export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
});