import { Img, initialize } from '@nativescript-community/ui-image';
import { EventData, Property } from '@nativescript/core';

export { initialize };

/**
 * The attributes of a `<zoomimage>`, on top of the ones of `Img`: the JSX typings of the svelte bindings are built
 * from this interface, so a property is an element attribute when it is declared here. Merged into `ZoomImageBase` below.
 */
export interface ZoomImageProperties {
    zoomScale: number;
    minZoom: number;
    maxZoom: number;
}

/**
 * Data of the `transformChanged` event: the native transform of the image (Android or iOS).
 */
export interface TransformEventData extends EventData {
    android?: any; // android.graphics.Matrix
    ios?: any; // CGAffineTransform
}

/**
 * Data of the `zoomChanged` event (Android).
 */
export interface ZoomChangedEventData extends EventData {
    scale: number;
}

export interface ZoomImageBase extends ZoomImageProperties {}
export abstract class ZoomImageBase extends Img {
    /**
     * Fired each time the zoom/pan transform changes. The event data contains the native transform:
     * `android` (`android.graphics.Matrix`, drawable bounds to view) or `ios` (`CGAffineTransform`).
     */
    public static transformEvent = 'transformChanged';

    abstract setZoom(scale: number, animated?: boolean, point?: { x; y });
}

export const zoomScaleProperty = new Property<ZoomImageBase, number>({
    name: 'zoomScale',
    defaultValue: 1
});

export const minZoomScaleProperty = new Property<ZoomImageBase, number>({
    name: 'minZoom',
    defaultValue: 1,
    valueConverter: parseFloat
});

export const maxZoomScaleProperty = new Property<ZoomImageBase, number>({
    name: 'maxZoom',
    defaultValue: 4,
    valueConverter: parseFloat
});

zoomScaleProperty.register(ZoomImageBase);
minZoomScaleProperty.register(ZoomImageBase);
maxZoomScaleProperty.register(ZoomImageBase);
