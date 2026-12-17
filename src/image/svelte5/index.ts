// The single entry of a Svelte 5 app: `register()` registers the `<image>` element and the same import brings its JSX typings
// (declared in `./attributes`, the `export type` below keeps them loaded in the declaration emit).
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';

export type { ImageAttributes } from './attributes';

/** Registers `<image>` (it overrides the core one) with its default name. To use another name, see the README. */
export function register() {
    registerNativeViewElement('image', () => require('..').Img);
}
