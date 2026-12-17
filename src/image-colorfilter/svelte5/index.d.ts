// Types only: `import '@nativescript-community/ui-image-colorfilter/svelte5'` in a Svelte 5 app adds the
// `colorMatrix` attribute to the `<image>` element of `@nativescript-community/ui-image/svelte5`.
import type {} from '@nativescript-community/ui-image/svelte5';

declare global {
    namespace svelteNative.JSX {
        interface ImageAttributes {
            colorMatrix?: number[];
        }
    }
}
