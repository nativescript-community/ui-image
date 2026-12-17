// Types only: `import '@nativescript-community/ui-image/svelte5'` in a Svelte 5 app declares the attributes of
// the `<image>` element (registered with `Img`) for svelte-check.
import type {} from '@nativescript-community/svelte-native'; // brings in the `svelteNative.JSX` types
import type { FailureEventData, FinalEventData, ImageProperties, LoadSourceEventData, ProgressEventData } from '..';

declare global {
    namespace svelteNative.JSX {
        // Merged into the `ImageAttributes` of svelte-native, which already types `src`, `stretch`, `tintColor`,
        // `loadMode`, `decodeWidth` and `decodeHeight`: they cannot be redeclared with another type.
        interface ImageAttributes extends Partial<Omit<ImageProperties, 'src' | 'stretch' | 'tintColor' | 'loadMode' | 'decodeWidth' | 'decodeHeight'>> {
            /** iOS: options added to the SDWebImage context of the request. */
            contextOptions?: Record<string, any>;
            'on:finalImageSet'?: (args: FinalEventData) => void;
            'on:failure'?: (args: FailureEventData) => void;
            'on:progress'?: (args: ProgressEventData) => void;
            'on:loadSource'?: (args: LoadSourceEventData) => void;
        }
    }
}
