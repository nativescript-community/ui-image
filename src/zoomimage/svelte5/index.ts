// The single entry of a Svelte 5 app: `register()` registers the `<zoomimage>` element and the same import brings its JSX typings.
// The `reference` keeps the JSX types loaded: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { TransformEventData, ZoomChangedEventData, ZoomImageProperties } from '..';

// the `<image>` attributes that `<zoomimage>` inherits: unlike `import type {}`, a type re-export is kept by the declaration emit
export type {} from '@nativescript-community/ui-image/svelte5/attributes';

/** Registers `<zoomimage>` with its default name. To use another name, see the README. */
export function register() {
    registerNativeViewElement('zoomimage', () => require('..').ZoomImg);
}

/** The attributes of `<zoomimage>`, to type a tag registered under another name. */
export type ZoomImageAttributes = svelteNative.JSX.ZoomImageAttributes;

declare global {
    namespace svelteNative.JSX {
        interface ZoomImageAttributes extends PluginImageAttributes, Partial<ZoomImageProperties> {
            'on:transformChanged'?: (args: TransformEventData) => void;
            'on:zoomChanged'?: (args: ZoomChangedEventData) => void;
        }
        interface IntrinsicElements {
            zoomimage: ZoomImageAttributes;
        }
    }
}
