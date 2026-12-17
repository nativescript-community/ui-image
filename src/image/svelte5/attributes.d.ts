// The `<image>` JSX typings, in a `.d.ts` so that `../../zoomimage/svelte5` can load them from the sources (a `.ts` entry of
// another package would be outside its `rootDir`). Loaded by `./index`.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import type { NativeElementNode } from '@nativescript-community/svelte-native/dom';
import type { FailureEventData, FinalEventData, ImageProperties, LoadSourceEventData, ProgressEventData, ScaleType } from '..';

/** The `stretch` values of the plugin (`ScaleType`): `fitStart`, `centerCrop`... */
export type ImageStretch = `${ScaleType}`;

/** The attributes of `<image>`, to type a tag registered under another name. */
export type ImageAttributes = svelteNative.JSX.PluginImageAttributes;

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

        // `stretch` is the only one narrower than what the plugin accepts (the others are already as wide).
        // svelte-native does not allow widening it on `ImageAttributes`: `<image>` is typed through extra `createElement` overloads.
        interface PluginImageAttributes extends Omit<ImageAttributes, 'stretch'> {
            stretch?: ImageStretch;
        }
        function createElement<Key extends 'image'>(element: Key | undefined | null, attrs: MultiPlatform<PluginImageAttributes>): NativeElementNode<any>;
        function createElement<Key extends 'image', T>(element: Key | undefined | null, attrsEnhancers: T, attrs: MultiPlatform<PluginImageAttributes> & T): NativeElementNode<any>;
    }
}
