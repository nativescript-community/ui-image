{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| <img src="https://github.com/nativescript-community/ui-image/raw/master/images/demo-ios.gif" height="500" /> | <img src="https://github.com/nativescript-community/ui-image/raw/master/images/demo-android.gif" height="500" /> |
| --- | ----------- |
| iOS Demo | Android Demo |

{{ template:toc }}

## Installation
Run the following command from the root of your project:

`ns plugin add {{ pkg.name }}`

## setup

```javascript
import imageModule = require("@nativescript-community/ui-zoomimage");

//do this before creating any image view
imageModule.initialize();
```

This component directly inherint `@nativescript-community/ui-image` so you can find the doc [here]()

It adds a few properties

### Events

- **transformChanged**

Fired each time the zoom/pan transform changes. The event data has the native transform: `android` (`android.graphics.Matrix`, drawable bounds to view) or `ios` (`CGAffineTransform`).

## Svelte 5

For an app using `@nativescript-community/svelte-native` >= 5 (the plugin does not depend on it). One import registers the element and brings its typings for svelte-check, with the ones of `<image>`:

```ts
import { register } from '@nativescript-community/ui-zoomimage/svelte5';

register(); // registers `<zoomimage>`, nothing is loaded until the tag is used
```

`zoomScale`, `minZoom`, `maxZoom` and the `transformChanged` and `zoomChanged` events are typed on `<zoomimage>`.

### Another tag name

To use another name, register it yourself and declare its attributes with the exported `ZoomImageAttributes` type:

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';

registerNativeViewElement('myzoomimage', () => require('@nativescript-community/ui-zoomimage').ZoomImg);
```

```ts
// in a .d.ts of your app
import type { ZoomImageAttributes } from '@nativescript-community/ui-zoomimage/svelte5';

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            myzoomimage: ZoomImageAttributes;
        }
    }
}
```

Registered names are lowercased at runtime, so `<myZoomImage>` works too. But svelte-check only type checks a tag written exactly like the key you declared: use a lowercase name, like the default one.

## Demos
This repository includes Angular, Vue.js demos. In order to run these execute the following in your shell:
```shell
$ git clone https://github.com/@nativescript-community/ui-image
$ cd ui-image
$ npm i
$ npm run setup
$ npm run build # && npm run build.angular
$ cd demo-ng # or demo-vue or demo-svelte
$ ns run ios|android
```

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}