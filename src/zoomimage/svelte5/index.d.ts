// Types only: `import '@nativescript-community/ui-zoomimage/svelte5'` in a Svelte 5 app declares the attributes of
// the `<zoomimage>` element (registered with `ZoomImg`) for svelte-check.
import type {} from '@nativescript-community/svelte-native'; // brings in the `svelteNative.JSX` types
import type {} from '@nativescript-community/ui-image/svelte5'; // the `<image>` attributes `<zoomimage>` inherits
import type { TransformEventData, ZoomChangedEventData, ZoomImageProperties } from '..';

declare global {
    namespace svelteNative.JSX {
        interface ZoomImageAttributes extends ImageAttributes, Partial<ZoomImageProperties> {
            'on:transformChanged'?: (args: TransformEventData) => void;
            'on:zoomChanged'?: (args: ZoomChangedEventData) => void;
        }
        interface IntrinsicElements {
            zoomimage: ZoomImageAttributes;
        }
    }
}
