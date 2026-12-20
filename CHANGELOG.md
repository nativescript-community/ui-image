# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.2.2](https://github.com/@nativescript-community/ui-image/compare/v5.2.1...v5.2.2) (2026-12-20)

### Bug Fixes

* **svelte5:** return any from the image createElement overloads ([53e3f76](https://github.com/@nativescript-community/ui-image/commit/53e3f766b21634bfd91e271926041f9ddc6f4416))

## [5.2.1](https://github.com/@nativescript-community/ui-image/compare/v5.2.0...v5.2.1) (2026-12-17)

### Bug Fixes

* **svelte5:** accept every `ScaleType` as `stretch` and type `clipToBounds` ([a2c93f4](https://github.com/@nativescript-community/ui-image/commit/a2c93f4cea9aa782bd930678b5a1c5eaae01c3ee))
* **svelte5:** type the `animatable` field of the `finalImageSet` event ([29a0ff1](https://github.com/@nativescript-community/ui-image/commit/29a0ff183e8453f1467bbc3ce0cdb2cb824c615c))

## [5.2.0](https://github.com/@nativescript-community/ui-image/compare/v5.1.1...v5.2.0) (2026-12-17)

### Features

* **svelte5:** add register() and export the attribute types of image and zoomimage ([2f3ecd6](https://github.com/@nativescript-community/ui-image/commit/2f3ecd64378fe236fc8ec8cc48eed2b753449376))
* **svelte5:** type the image and zoomimage JSX attributes from the plugins ([9ad0c6c](https://github.com/@nativescript-community/ui-image/commit/9ad0c6c2f5f2f095ed597f1800849bdc3a11269f))

## [5.1.1](https://github.com/@nativescript-community/ui-image/compare/v5.1.0...v5.1.1) (2026-11-13)

### Bug Fixes

* **android:** cap the decoded size of images with an extreme aspect ratio ([8282d0b](https://github.com/@nativescript-community/ui-image/commit/8282d0b559f834bd7a4195f712263f72e15dfc13))
* **android:** limit the size of the bitmaps not decoded by Glide ([c999950](https://github.com/@nativescript-community/ui-image/commit/c999950351ac6c98c23bfd2d68ed1fc6e51c2390))
* **android:** load images of views sized by their content ([1970c4c](https://github.com/@nativescript-community/ui-image/commit/1970c4c328ce4adff9e1babfff17063a510b3a1f))
* **android:** load images of views with no side defined ([909c00b](https://github.com/@nativescript-community/ui-image/commit/909c00b783a200dd98e95a1fe2c524ec377919ac))
* **android:** return a real float from the shared transition blend progress ([92d6414](https://github.com/@nativescript-community/ui-image/commit/92d64140d51d39d78a743c21cd8116dde19b4ad3))

## [5.1.0](https://github.com/@nativescript-community/ui-image/compare/v5.0.18...v5.1.0) (2026-11-10)

### Features

* **android:** make OkHttp optional ([1c0b9b9](https://github.com/@nativescript-community/ui-image/commit/1c0b9b9763848fe4a760ee85394d1fe7ae2ae7cd))
* **android:** shared element transition handler for MatrixImageView ([8a1afb5](https://github.com/@nativescript-community/ui-image/commit/8a1afb53da8a94946c6c8d9e0b3250f1c56202b4))
* **image:** animate imageRotation without a patched core ([7e92d5d](https://github.com/@nativescript-community/ui-image/commit/7e92d5d44dbcdeb86e5f833116b6f203c56b66c6))
* **image:** support headers and src as functions, add onInitialize and custom OkHttp client ([e5bf826](https://github.com/@nativescript-community/ui-image/commit/e5bf82687f9aa23b240346c2575702622b705f14))
* **zoomimage:** add transformChanged event and limit iOS panning to the image ([99c40d1](https://github.com/@nativescript-community/ui-image/commit/99c40d19670c8654482ad7162609fa694109d234))

### Bug Fixes

* **android:** clip image drawing to the view bounds ([fefb78e](https://github.com/@nativescript-community/ui-image/commit/fefb78e37a9055a3d44d2cf444ac6458a0dd0847))
* **ios:** reload on blur, tint, circle and radius changes, keep the image while reloading ([b7c1749](https://github.com/@nativescript-community/ui-image/commit/b7c1749b23cbc75c1ca1e9d85e098ec3f74b5968))
* **zoomimage:** hand horizontal swipes to a parent pager at the image edge on Android ([ca827b5](https://github.com/@nativescript-community/ui-image/commit/ca827b52f4c0285619ab99cce215cd81ad238570))
* **zoomimage:** keep parents from stealing pan gestures on Android ([9aea312](https://github.com/@nativescript-community/ui-image/commit/9aea312503cdbb6f219b7c6db4ea589715de42a4))
* **zoomimage:** keep the zoom and position when the view is resized on iOS ([6cad52e](https://github.com/@nativescript-community/ui-image/commit/6cad52e8e0ff465dc3f1cbf6db82ad64814ca4d8))

## [5.0.18](https://github.com/@nativescript-community/ui-image/compare/v5.0.17...v5.0.18) (2026-10-21)

### Bug Fixes

* **ios:** honor cacheType and headers in ImagePipeline prefetch ([25898dd](https://github.com/@nativescript-community/ui-image/commit/25898dd8e7602d55134b6740969849f7499b263c))

## [5.0.17](https://github.com/@nativescript-community/ui-image/compare/v5.0.16...v5.0.17) (2026-05-05)

**Note:** Version bump only for package ui-image

## [5.0.16](https://github.com/@nativescript-community/ui-image/compare/v5.0.15...v5.0.16) (2026-04-02)

**Note:** Version bump only for package ui-image

## [5.0.15](https://github.com/@nativescript-community/ui-image/compare/v5.0.14...v5.0.15) (2026-03-31)

**Note:** Version bump only for package ui-image

## [5.0.14](https://github.com/@nativescript-community/ui-image/compare/v5.0.13...v5.0.14) (2026-01-07)

### Bug Fixes

* **image:** ios fix for image not updating. Pipeline fixes ([052459a](https://github.com/@nativescript-community/ui-image/commit/052459adffb5d84c830c17d7f3b8f949687d1f7a))

## [5.0.13](https://github.com/@nativescript-community/ui-image/compare/v5.0.12...v5.0.13) (2025-12-26)

**Note:** Version bump only for package ui-image

## [5.0.12](https://github.com/@nativescript-community/ui-image/compare/v5.0.11...v5.0.12) (2025-12-11)

### Bug Fixes

* **ui-zoomimage:** android build fix ([cf3ab85](https://github.com/@nativescript-community/ui-image/commit/cf3ab85732815d3da0bedc212dd65114362667ee))

## [5.0.11](https://github.com/@nativescript-community/ui-image/compare/v5.0.10...v5.0.11) (2025-12-11)

### Bug Fixes

* **ui-image:** android native-api-usage fix ([9d3ced7](https://github.com/@nativescript-community/ui-image/commit/9d3ced7ce4c1f01a5413925ec1863cb4697d27de))

## [5.0.10](https://github.com/@nativescript-community/ui-image/compare/v5.0.9...v5.0.10) (2025-12-11)

### Bug Fixes

* **ui-zoomimage:** android build fix ([0ed710d](https://github.com/@nativescript-community/ui-image/commit/0ed710d426a6c9ded653aab6202d7a95a3be02e2))

## [5.0.9](https://github.com/@nativescript-community/ui-image/compare/v5.0.8...v5.0.9) (2025-12-11)

### Bug Fixes

* **android:** build fix ([145269a](https://github.com/@nativescript-community/ui-image/commit/145269a197867aa8b8597af021730e33e2d6bcdd))

## [5.0.8](https://github.com/@nativescript-community/ui-image/compare/v5.0.7...v5.0.8) (2025-12-09)

### Bug Fixes

* **android:** allow to configure memory size ([02fc293](https://github.com/@nativescript-community/ui-image/commit/02fc2930ad6993f709ae567ca0bcbe9b00fb0d2f))
* **android:** much better crossfading between images of different ratio ([2321ba1](https://github.com/@nativescript-community/ui-image/commit/2321ba19b4fe8e47e4842c374557dd2512b5ac4d))

## [5.0.7](https://github.com/@nativescript-community/ui-image/compare/v5.0.6...v5.0.7) (2025-12-02)

### Bug Fixes

* cache ([9f2357d](https://github.com/@nativescript-community/ui-image/commit/9f2357dbea9af93d6af5551c8f9436a36c01f841))

## [5.0.6](https://github.com/@nativescript-community/ui-image/compare/v5.0.5...v5.0.6) (2025-12-01)

### Bug Fixes

* **android:** crash in prefetchToMemoryCache and prefetchToDiskCache ([2c3502c](https://github.com/@nativescript-community/ui-image/commit/2c3502c52803cb81ae55cb948838fc097f13af53))

## [5.0.5](https://github.com/@nativescript-community/ui-image/compare/v5.0.4...v5.0.5) (2025-12-01)

### Bug Fixes

* **android:** ImagePipeline prefetch wait for finish ([90896a8](https://github.com/@nativescript-community/ui-image/commit/90896a8da151badbc77ee3dcd9e92091ee06074a))

## [5.0.4](https://github.com/@nativescript-community/ui-image/compare/v5.0.3...v5.0.4) (2025-11-28)

### Bug Fixes

* **android:** build fix ([b7251b6](https://github.com/@nativescript-community/ui-image/commit/b7251b684d3d2b0d9027e2cfbff3da064783998c))

## [5.0.3](https://github.com/@nativescript-community/ui-image/compare/v5.0.2...v5.0.3) (2025-11-28)

### Bug Fixes

* **android:** build fix ([f68b4bc](https://github.com/@nativescript-community/ui-image/commit/f68b4bcfc0b4909ab3013452d9ad7f55b21427d5))

## [5.0.2](https://github.com/@nativescript-community/ui-image/compare/v5.0.1...v5.0.2) (2025-11-28)

### Bug Fixes

* prevent duplicate calls to initImage ([dbf352b](https://github.com/@nativescript-community/ui-image/commit/dbf352be37ae606cc8fc8686c01c612774d47dee))

## [5.0.1](https://github.com/@nativescript-community/ui-image/compare/v5.0.0...v5.0.1) (2025-11-25)

### Bug Fixes

* **android:** preventPreClearDrawable and silence some okhttp errors ([0db61df](https://github.com/@nativescript-community/ui-image/commit/0db61df3256417378658f8934125734cf81bfc85))

## [5.0.0](https://github.com/@nativescript-community/ui-image/compare/v4.6.6...v5.0.0) (2025-11-25)

### Features

* **android:** plugin now uses Glide. Comes with many new features ( alwaysFade, progress event, loadSource event, improved ZoomImage...) ([cb75fa9](https://github.com/@nativescript-community/ui-image/commit/cb75fa9b32102d9a4cceedbb1fe982d71d47b3c6))
* **ios:** updated SDWebImage, progress and loadSource events ([989cda4](https://github.com/@nativescript-community/ui-image/commit/989cda47b02f0f49d2f0f6d512481511b9669ce8))

## [4.6.6](https://github.com/@nativescript-community/ui-image/compare/v4.6.5...v4.6.6) (2025-11-21)

### Bug Fixes

* **android:** unwanted log ([73b1d5f](https://github.com/@nativescript-community/ui-image/commit/73b1d5fe093c638a7437b4d98706af21744db57c))

## [4.6.5](https://github.com/@nativescript-community/ui-image/compare/v4.6.4...v4.6.5) (2025-11-21)

### Bug Fixes

* **android:** new fetchingFrom event to know when fetching from network ([e69c70f](https://github.com/@nativescript-community/ui-image/commit/e69c70fb748886816d7ad7c4bb59e7d9ade4b2e1))

## [4.6.4](https://github.com/@nativescript-community/ui-image/compare/v4.6.3...v4.6.4) (2025-10-29)

### Bug Fixes

* **android:** native-api-usage fix ([8dd2f32](https://github.com/@nativescript-community/ui-image/commit/8dd2f325c9e30ef2f8dff6551324c1a2133e18cc))

## [4.6.3](https://github.com/@nativescript-community/ui-image/compare/v4.6.2...v4.6.3) (2025-10-22)

### Bug Fixes

* **android:** regression update Fresco version to 3.6.0 ([189347e](https://github.com/@nativescript-community/ui-image/commit/189347eb38b623edefc9ee1145985f77c11bcee8))

## [4.6.2](https://github.com/@nativescript-community/ui-image/compare/v4.6.1...v4.6.2) (2025-10-08)

### Bug Fixes

* **android:** build fix ([f8c72e7](https://github.com/@nativescript-community/ui-image/commit/f8c72e726ba8543d792965a2b6e48d7a760d0075))

## [4.6.1](https://github.com/@nativescript-community/ui-image/compare/v4.6.0...v4.6.1) (2025-10-08)

### Bug Fixes

* support N official cli ([6988afe](https://github.com/@nativescript-community/ui-image/commit/6988afe51896626e5accc738e8febd340f09ae2e))

## [4.6.0](https://github.com/@nativescript-community/ui-image/compare/v4.5.7...v4.6.0) (2025-10-06)

### Features

* **image:** new `noRatioEnforce` property ([66c2b91](https://github.com/@nativescript-community/ui-image/commit/66c2b91f61edc29b0bc41d90507d6206d6b96840))

## [4.5.7](https://github.com/@nativescript-community/ui-image/compare/v4.5.5...v4.5.7) (2025-09-25)

### Bug Fixes

* prevent error if OnLayout is called after unload ([0ac6cba](https://github.com/@nativescript-community/ui-image/commit/0ac6cbad7ce29c489eb92b5dea92586c8ce82683))

## [4.5.6](https://github.com/@nativescript-community/ui-image/compare/v4.5.5...v4.5.6) (2025-09-25)

### Bug Fixes

* prevent error if OnLayout is called after unload ([0ac6cba](https://github.com/@nativescript-community/ui-image/commit/0ac6cbad7ce29c489eb92b5dea92586c8ce82683))

## [4.5.5](https://github.com/@nativescript-community/ui-image/compare/v4.5.4...v4.5.5) (2025-07-16)

### Bug Fixes

* **android:** updated fresco version ([d3d871d](https://github.com/@nativescript-community/ui-image/commit/d3d871dabd7415bac5fd10197ff3a8e4ba23d68e))

## [4.5.4](https://github.com/@nativescript-community/ui-image/compare/v4.5.3...v4.5.4) (2024-11-12)

### Bug Fixes

* **zoomimage:** android fix for current zoom being reset on `updateImageUri` ([6a312cc](https://github.com/@nativescript-community/ui-image/commit/6a312ccec049a2b9e852bf34bd743ce949511d62))

## [4.5.3](https://github.com/@nativescript-community/ui-image/compare/v4.5.2...v4.5.3) (2024-09-11)

### Bug Fixes

* **image:** ios fix for when ZoomImage is used inside a pager ([db6ed69](https://github.com/@nativescript-community/ui-image/commit/db6ed6958473c48ad799ef7154f58a9cf3841a3a))

## [4.5.2](https://github.com/@nativescript-community/ui-image/compare/v4.5.1...v4.5.2) (2024-05-14)

### Bug Fixes

* **image:** ios added `ImagePipeline.iosComplexCacheEviction` ([3ec2029](https://github.com/@nativescript-community/ui-image/commit/3ec2029412fbf07517adbd1dec6ac24d1ae38085))
* **zoomimage:** error fix when setting image to null ([8b3bf20](https://github.com/@nativescript-community/ui-image/commit/8b3bf206f65b0504f9f953f3a72157158ce94b58))

## [4.5.1](https://github.com/@nativescript-community/ui-image/compare/v4.5.0...v4.5.1) (2024-04-25)

### Bug Fixes

* **image:** android production build fix with native-api-usage ([51fa2bc](https://github.com/@nativescript-community/ui-image/commit/51fa2bcf054d18edccd72c6c7cbda59d0149274c))

## [4.5.0](https://github.com/@nativescript-community/ui-image/compare/v4.4.0...v4.5.0) (2024-04-23)

### Features

* **image:** ability to add request headers ios ([b33d959](https://github.com/@nativescript-community/ui-image/commit/b33d959b21e403fc73d53670282f109959c769e0))
* **image:** headers property support. Thanks to @Logikgate ([8704ee7](https://github.com/@nativescript-community/ui-image/commit/8704ee7dcd17518f1e330b57103eab23b514aac2))

## [4.4.0](https://github.com/@nativescript-community/ui-image/compare/v4.3.41...v4.4.0) (2024-04-23)

### Features

* **image:** add progress indicator for ios ([11b894a](https://github.com/@nativescript-community/ui-image/commit/11b894a787afae629ba53038bbbcad4e1a48fc54))

## [4.3.41](https://github.com/@nativescript-community/ui-image/compare/v4.3.40...v4.3.41) (2024-04-23)

### Bug Fixes

* **android:** upgraded native fresco versions ([bbed71b](https://github.com/@nativescript-community/ui-image/commit/bbed71b73b3625811fe089ac909149e723edabb4))
* **zoomimage:** typings for for `initialize` method ([fb57470](https://github.com/@nativescript-community/ui-image/commit/fb57470e2db574e2b59a5e7ab23578f5be569b3f))

## [4.3.40](https://github.com/@nativescript-community/ui-image/compare/v4.3.39...v4.3.40) (2024-04-03)

### Bug Fixes

* **zoomimage,ios:** better zoomimage component ([d16ff34](https://github.com/@nativescript-community/ui-image/commit/d16ff34b3c28a091b2f42ae151d52520f0f1db14))

## [4.3.39](https://github.com/@nativescript-community/ui-image/compare/v4.3.38...v4.3.39) (2024-03-29)

### Bug Fixes

* **zoomimage:** typings fix ([05b4b85](https://github.com/@nativescript-community/ui-image/commit/05b4b85cf3eafe1a9bfabb6de1e09d7633422ed7))

## [4.3.38](https://github.com/@nativescript-community/ui-image/compare/v4.3.37...v4.3.38) (2024-03-29)

### Bug Fixes

* **image:** better error handling ([6018d0a](https://github.com/@nativescript-community/ui-image/commit/6018d0ad65f9ba8aec45a90dfc1798d2851404cb))

## [4.3.37](https://github.com/@nativescript-community/ui-image/compare/v4.3.36...v4.3.37) (2024-03-29)

### Bug Fixes

* **zoomimage:** improvements ([535e433](https://github.com/@nativescript-community/ui-image/commit/535e4337d41946093da2f2d169f568036d6eee5f))

## [4.3.36](https://github.com/@nativescript-community/ui-image/compare/v4.3.35...v4.3.36) (2024-03-28)

### Bug Fixes

* `ImagePipeline.getCacheKey` working correctly on iOS / Android ([a7492a4](https://github.com/@nativescript-community/ui-image/commit/a7492a4b036dcc07cc24dfb63db20a420aa11734))

## [4.3.35](https://github.com/@nativescript-community/ui-image/compare/v4.3.34...v4.3.35) (2024-03-22)

### Bug Fixes

* **ios:** new contextOptions property to pass ([72f3ed6](https://github.com/@nativescript-community/ui-image/commit/72f3ed62c829994858ecb6ea0a0e4b7687aeba2a))

## [4.3.34](https://github.com/@nativescript-community/ui-image/compare/v4.3.33...v4.3.34) (2024-02-27)

**Note:** Version bump only for package ui-image

## [4.3.33](https://github.com/@nativescript-community/ui-image/compare/v4.3.32...v4.3.33) (2024-02-27)

**Note:** Version bump only for package ui-image

## [4.3.32](https://github.com/@nativescript-community/ui-image/compare/v4.3.31...v4.3.32) (2024-02-24)

**Note:** Version bump only for package ui-image

## [4.3.31](https://github.com/@nativescript-community/ui-image/compare/v4.3.30...v4.3.31) (2024-02-23)

### Bug Fixes

* **image,ios:** fix for decodeWidth/decodeHeight ([d056b89](https://github.com/@nativescript-community/ui-image/commit/d056b8952fdef091dad458742a344ab3f280b6b3))

## [4.3.30](https://github.com/@nativescript-community/ui-image/compare/v4.3.29...v4.3.30) (2024-02-16)

### Bug Fixes

* allow only decodeWidth or decodeHeight to be specified ([6062459](https://github.com/@nativescript-community/ui-image/commit/60624598e9226bedaebe682cfdb0219235fcb36d))

## [4.3.29](https://github.com/@nativescript-community/ui-image/compare/v4.3.28...v4.3.29) (2024-02-02)

### Bug Fixes

* **ios:** npm release fix ([68a75fe](https://github.com/@nativescript-community/ui-image/commit/68a75fe83488c83d897b0358b580563390d027a3))

## [4.3.28](https://github.com/@nativescript-community/ui-image/compare/v4.3.27...v4.3.28) (2024-01-23)

### Bug Fixes

* **android:** `roundBottomLeftRadius` and others were not transform  to pixel size ([163c4cc](https://github.com/@nativescript-community/ui-image/commit/163c4cc092ae96eee3a5efa2b53a4c4a505764bf))
* **android:** improvement for future N ([f8e10f5](https://github.com/@nativescript-community/ui-image/commit/f8e10f56945dbb76800d9fd90f2c6bd40966423f))
* **android:** wrong unit for roundTopLeftRadius and others ([d6460d9](https://github.com/@nativescript-community/ui-image/commit/d6460d94738d9bfa1e9058b9e046fd4d56514a8d))

## [4.3.27](https://github.com/@nativescript-community/ui-image/compare/v4.3.26...v4.3.27) (2023-11-24)

### Bug Fixes

* `updateImageUri` and `evictFromDiskCache` and `evictFromCache` are now async ([ea183ed](https://github.com/@nativescript-community/ui-image/commit/ea183ed9faab3f0dd857e0d29dada5932e79838f))

## [4.3.26](https://github.com/@nativescript-community/ui-image/compare/v4.3.25...v4.3.26) (2023-11-24)

### Bug Fixes

* **ios:** imageRotation to behave like android (90 = rotation right) ([f6674c8](https://github.com/@nativescript-community/ui-image/commit/f6674c8f635c2c900decd851e804fb51ed1d02c4))

## [4.3.25](https://github.com/@nativescript-community/ui-image/compare/v4.3.24...v4.3.25) (2023-11-23)

**Note:** Version bump only for package ui-image

## [4.3.24](https://github.com/@nativescript-community/ui-image/compare/v4.3.23...v4.3.24) (2023-11-23)

### Features

* **ios:** imageRotation support ([b0fbfc2](https://github.com/@nativescript-community/ui-image/commit/b0fbfc2a96fb047740cd3646cf1118acfe50e29d))

## [4.3.23](https://github.com/@nativescript-community/ui-image/compare/v4.3.22...v4.3.23) (2023-11-22)

### Bug Fixes

* aspectFill not working ([096ccc5](https://github.com/@nativescript-community/ui-image/commit/096ccc583b1007971a9ddd961d894ff4edf4b9b6))
* **ios:** updated native dep ([e6cc5f5](https://github.com/@nativescript-community/ui-image/commit/e6cc5f5e0d42f048acbf37d0f8b936f138326b78))

### Features

* cacheKey support ([66cbf3c](https://github.com/@nativescript-community/ui-image/commit/66cbf3c4b4f4863ac66b97c1dfab6af19ec528a3))

## [4.3.22](https://github.com/@nativescript-community/ui-image/compare/v4.3.21...v4.3.22) (2023-11-17)

### Bug Fixes

* edge cases auto measurement fix ([dff9f29](https://github.com/@nativescript-community/ui-image/commit/dff9f293f22f36641bd623fd8df3a5799ad14ffa))

## [4.3.21](https://github.com/@nativescript-community/ui-image/compare/v4.3.20...v4.3.21) (2023-11-09)

### Bug Fixes

* **zoomimage:** android regression ([e5558f2](https://github.com/@nativescript-community/ui-image/commit/e5558f207de7d4d692f4e107e0ea7bb96c94a3eb))

## [4.3.20](https://github.com/@nativescript-community/ui-image/compare/v4.3.19...v4.3.20) (2023-11-03)

### Bug Fixes

* cache improvements ([a87ae92](https://github.com/@nativescript-community/ui-image/commit/a87ae92552f3a72c71004ff1902c370e727dba5e))
* **ios:** improved colorMatrix handling. Should be faster ([c2bf9c0](https://github.com/@nativescript-community/ui-image/commit/c2bf9c0eb82cadcacbed2e968b5e65a95df37499))

## [4.3.19](https://github.com/@nativescript-community/ui-image/compare/v4.3.18...v4.3.19) (2023-10-10)

### Bug Fixes

* **android:** imageRotation fix for negative values ([45ebf54](https://github.com/@nativescript-community/ui-image/commit/45ebf54ff472829f74a336bb8d6511ad53c453d7))

## [4.3.18](https://github.com/@nativescript-community/ui-image/compare/v4.3.17...v4.3.18) (2023-10-09)

**Note:** Version bump only for package ui-image

## [4.3.17](https://github.com/@nativescript-community/ui-image/compare/v4.3.16...v4.3.17) (2023-10-05)

### Bug Fixes

* **android:** correct behavior while within a pager ([9aca98f](https://github.com/@nativescript-community/ui-image/commit/9aca98fff50f8d0e99a3a27f73861d089aeafe55))

## [4.3.16](https://github.com/@nativescript-community/ui-image/compare/v4.3.15...v4.3.16) (2023-09-29)

### Bug Fixes

* **android:** fix for image disappearing on fragment/ativity transitions. See https://github.com/facebook/fresco/issues/1446 ([b36d001](https://github.com/@nativescript-community/ui-image/commit/b36d0012af443fadcdb969e901f7f0e69f4e0c80))

## [4.3.15](https://github.com/@nativescript-community/ui-image/compare/v4.3.14...v4.3.15) (2023-09-28)

### Bug Fixes

* **android:** ensure stretch and imageRotation are updated correctly on change ([fb6d15e](https://github.com/@nativescript-community/ui-image/commit/fb6d15e0e6c90908b68c7aa6369f2b66e2104b20))
* **android:** most stretch values are now working correctly with imageRotation ([323d42e](https://github.com/@nativescript-community/ui-image/commit/323d42edc85e57145cb4e7e6158b72e256437d0d))
* imageRotation default value ([f9f4cef](https://github.com/@nativescript-community/ui-image/commit/f9f4cefa5fbe8f98e7aa8b372d5e6cf80af1d08f))
* typings fix ([3aa9b71](https://github.com/@nativescript-community/ui-image/commit/3aa9b713d091d5b324756b9198e21643564c35f9))

## [4.3.14](https://github.com/@nativescript-community/ui-image/compare/v4.3.13...v4.3.14) (2023-09-27)

### Bug Fixes

* **zoomimage:** support minZoom and maxZoom as string ([57280ad](https://github.com/@nativescript-community/ui-image/commit/57280adf32361a21999b0ffc1033c49354ce3ad1))

## [4.3.13](https://github.com/@nativescript-community/ui-image/compare/v4.3.12...v4.3.13) (2023-09-27)

### Bug Fixes

* **android:** border radius correctly working now ([69c2732](https://github.com/@nativescript-community/ui-image/commit/69c27327ebc627901a6aa4e7617b8975b3d14bc4))

## [4.3.12](https://github.com/@nativescript-community/ui-image/compare/v4.3.11...v4.3.12) (2023-09-26)

### Bug Fixes

* **android:** zoomimage not showing anything ([a8c666b](https://github.com/@nativescript-community/ui-image/commit/a8c666bec8ffd0b3bc0907e0e9ddab89ec8dfbaf))

## [4.3.11](https://github.com/@nativescript-community/ui-image/compare/v4.3.10...v4.3.11) (2023-08-15)

### Bug Fixes

* **android:** faster src property set ([49be448](https://github.com/@nativescript-community/ui-image/commit/49be4486be2fc73ab35ccf3286e5870834833b09))
* **android:** improved perfomances ([67f2a7c](https://github.com/@nativescript-community/ui-image/commit/67f2a7ca58b04ede2b1260c4b64b3231d0fc2fe2))
* **android:** updated fresco version ([99c9ad8](https://github.com/@nativescript-community/ui-image/commit/99c9ad8de16e92869ef873c8345b018fe2b71028))
* default stretch to aspectFill ([def2438](https://github.com/@nativescript-community/ui-image/commit/def24381283c409ab806f596c8ccf98f16004fd0))

## [4.3.10](https://github.com/@nativescript-community/ui-image/compare/v4.3.9...v4.3.10) (2023-06-08)

### Bug Fixes

* **android:** more native-api-usage fixes ([d0dbe74](https://github.com/@nativescript-community/ui-image/commit/d0dbe746b066b929a267a9d48f90ef05f6279cd2))

## [4.3.9](https://github.com/@nativescript-community/ui-image/compare/v4.3.8...v4.3.9) (2023-05-31)

### Bug Fixes

* **android:** trying to remove build warnings ([e4686b2](https://github.com/@nativescript-community/ui-image/commit/e4686b202f4c841730ea32357035d9ebb440020f))

## [4.3.8](https://github.com/@nativescript-community/ui-image/compare/v4.3.7...v4.3.8) (2023-05-24)

**Note:** Version bump only for package ui-image

## [4.3.7](https://github.com/@nativescript-community/ui-image/compare/v4.3.6...v4.3.7) (2023-05-23)

### Bug Fixes

* **android:** better native-api-usage ([be61cc8](https://github.com/@nativescript-community/ui-image/commit/be61cc8b4963baf91c743eee465d7ddba2233e84))
* **android:** noCache fix for disk cache ([15d0759](https://github.com/@nativescript-community/ui-image/commit/15d075937a49f3b83968b2c1249882bd980e1750))

## [4.3.6](https://github.com/@nativescript-community/ui-image/compare/v4.3.5...v4.3.6) (2022-12-01)

**Note:** Version bump only for package nativescript-image

## [4.3.5](https://github.com/@nativescript-community/ui-image/compare/v4.3.4...v4.3.5) (2022-09-29)

### Bug Fixes

* **ios:** prevent error when image loaded after view dispose ([4fdaadb](https://github.com/@nativescript-community/ui-image/commit/4fdaadbdcfd485ac5b65f7d25903720644a6c749))

## [4.3.4](https://github.com/@nativescript-community/ui-image/compare/v4.3.3...v4.3.4) (2022-09-20)

### Features

* **image:** android support for `useOkhttp` ([dd79abf](https://github.com/@nativescript-community/ui-image/commit/dd79abf5f9c2419b501284ecf419327d0bc7597e))

## [4.3.3](https://github.com/@nativescript-community/ui-image/compare/v4.3.2...v4.3.3) (2022-09-12)

### Bug Fixes

* **image:** android prevent image reloading too many times ([e9a53b8](https://github.com/@nativescript-community/ui-image/commit/e9a53b8111e7d52b05e6c94edd689148321745eb))

### Features

* **image-colorfilter:** works with N Image component ([50910b9](https://github.com/@nativescript-community/ui-image/commit/50910b936d4e5e8633904f81ca86f4dd46222c8a))

## [4.3.2](https://github.com/@nativescript-community/ui-image/compare/v4.3.1...v4.3.2) (2022-07-15)

### Bug Fixes

* **image:** imageRotation scaling fix ([2f12172](https://github.com/@nativescript-community/ui-image/commit/2f12172c022c9e6122420763a43b68a2bc137503))

## [4.3.1](https://github.com/@nativescript-community/ui-image/compare/v4.3.0...v4.3.1) (2022-07-14)

### Bug Fixes

* **image:** make imageRotation work in ListView ([58913bd](https://github.com/@nativescript-community/ui-image/commit/58913bde275284ed704fac07b4154c11090bc7b9))

# [4.3.0](https://github.com/@nativescript-community/ui-image/compare/v4.2.1...v4.3.0) (2022-07-13)

### Bug Fixes

* **image-colorfilter:** property handling fix ([49ee178](https://github.com/@nativescript-community/ui-image/commit/49ee178cbf3100c96d12116a7894af67abc4c05c))
* **zoomimage:** double tap zoom + pager fix ([c94408c](https://github.com/@nativescript-community/ui-image/commit/c94408cc9eb80ccf150da8348ffbac4903d428d6))

### Features

* **image:** imageRotation support (android only for now) ([1f5b597](https://github.com/@nativescript-community/ui-image/commit/1f5b59749317ad73e03961c280206fa2523d0b8d))

## [4.2.1](https://github.com/@nativescript-community/ui-image/compare/v4.2.0...v4.2.1) (2022-07-08)

### Bug Fixes

* **colorfilter:** support null value ([1eadcd9](https://github.com/@nativescript-community/ui-image/commit/1eadcd9c316871de7ab4d0b108679ed495a80b63))
* **zoomimage:** cleanup ([bbaf5cc](https://github.com/@nativescript-community/ui-image/commit/bbaf5cc5f3697a8204ca7ed17815e77db389de57))

# [4.2.0](https://github.com/@nativescript-community/ui-image/compare/v4.1.8...v4.2.0) (2022-07-08)

### Bug Fixes

* **image:** updated native deps ([8fb1f4b](https://github.com/@nativescript-community/ui-image/commit/8fb1f4ba1c30101443dbeb098ae23161ccf56a62))

### Features

* new `@nativescript-community/ui-image-colorfilter` pacakge ([2701766](https://github.com/@nativescript-community/ui-image/commit/27017668061e4ee988c45e068d709eff9b1a8f8c))
* new `@nativescript-community/ui-zoomimage` package ([c8a2903](https://github.com/@nativescript-community/ui-image/commit/c8a2903b5dd014e13aa8c2df93724da995100a9b))

## [4.1.8](https://github.com/nativescript-community/ui-image/compare/v4.1.7...v4.1.8) (2022-07-01)

### Features

* allow src to be a promise ([01f930c](https://github.com/nativescript-community/ui-image/commit/01f930c85324ace798461b8ba45256b83759ab79))

## [4.1.7](https://github.com/nativescript-community/ui-image/compare/v4.1.6...v4.1.7) (2022-06-13)

### Bug Fixes

* **android:** trying to fix build ([b8e0201](https://github.com/nativescript-community/ui-image/commit/b8e020156a9bf3cfb5a8c865789e826bd13d12ae))

## [4.1.6](https://github.com/nativescript-community/ui-image/compare/v4.1.5...v4.1.6) (2022-02-18)

### Bug Fixes

* **android:** build fix ([d985433](https://github.com/nativescript-community/ui-image/commit/d9854332a780393c1677d045c3efdadc936a2d03))

## [4.1.5](https://github.com/nativescript-community/ui-image/compare/v4.1.4...v4.1.5) (2022-02-18)

### Bug Fixes

* **android:** build fix with N forks ([dfb24ef](https://github.com/nativescript-community/ui-image/commit/dfb24efb98bc0a2b777b2261db71513b8ea215e8))

## [4.1.4](https://github.com/nativescript-community/ui-image/compare/v4.1.3...v4.1.4) (2022-01-14)

### Bug Fixes

* **android:** missing native-api-usage ([0019db6](https://github.com/nativescript-community/ui-image/commit/0019db697a94bad4208aa1803f8baa8b96fb0554))

## [4.1.3](https://github.com/nativescript-community/ui-image/compare/v4.1.2...v4.1.3) (2022-01-14)

### Bug Fixes

* **ios:** fixed transforms not being applied. New `animatedImageView` property to be set when using animated images ([5fb20f1](https://github.com/nativescript-community/ui-image/commit/5fb20f1d13cc48fe57000dc2fa6bb15c8b568ff0))

## [4.1.2](https://github.com/nativescript-community/ui-image/compare/v4.1.1...v4.1.2) (2021-12-29)

**Note:** Version bump only for package @nativescript-community/ui-image

## [4.1.1](https://github.com/nativescript-community/ui-image/compare/v4.1.0...v4.1.1) (2021-12-23)

### Bug Fixes

* android remove dep on annotationx ([c9fdfbe](https://github.com/nativescript-community/ui-image/commit/c9fdfbe8f7c7f876abb53b1d8b9b7c68d65ae21f))

### Features

* android flipper supprt ([4031fa4](https://github.com/nativescript-community/ui-image/commit/4031fa451ba16ce1ed79323d8ee79b33c570fd25))

# [4.1.0](https://github.com/nativescript-community/ui-image/compare/v4.0.34...v4.1.0) (2021-10-21)

### Features

* **android:** native-api-usage ([0ec235c](https://github.com/nativescript-community/ui-image/commit/0ec235c2df1d5c4f6f30615766ea17ba74576dc7))

## [4.0.34](https://github.com/nativescript-community/ui-image/compare/v4.0.33...v4.0.34) (2021-10-15)

### Bug Fixes

* **ios:** placeholder not set when no src ([ab7e91c](https://github.com/nativescript-community/ui-image/commit/ab7e91c1953f96ee77369625c6da6a1fb0a55935))

## [4.0.33](https://github.com/nativescript-community/ui-image/compare/v4.0.32...v4.0.33) (2021-10-08)

### Bug Fixes

* **ios:** fade animations trigger like on android ([5448bb5](https://github.com/nativescript-community/ui-image/commit/5448bb52b646384528ad097090acbdfcd329c118))

## [4.0.32](https://github.com/nativescript-community/ui-image/compare/v4.0.31...v4.0.32) (2021-10-08)

### Bug Fixes

* **ios:** fix for failure image not set ([465631f](https://github.com/nativescript-community/ui-image/commit/465631f8c5b0d4f5ef81820bdbefda8d1f79c16e))
* **ios:** fix for placeholder not “sticking” ([3013405](https://github.com/nativescript-community/ui-image/commit/3013405263f221cc67751de75ec4ba9d614f4f61))

## [4.0.31](https://github.com/nativescript-community/ui-image/compare/v4.0.30...v4.0.31) (2021-10-07)

### Features

* fontIcon support for all images (placeholder, ….) ([22eb284](https://github.com/nativescript-community/ui-image/commit/22eb284ebe5927faca1befc09b44210b506c4f8a))

## [4.0.30](https://github.com/nativescript-community/ui-image/compare/v4.0.29...v4.0.30) (2021-10-07)

### Bug Fixes

* **android:** placeholder and other wont have memory issues anymore when using `res://...` ([88487a2](https://github.com/nativescript-community/ui-image/commit/88487a2630c9a4b58df40ffa2497feaff43d9f16))

## [4.0.29](https://github.com/nativescript-community/ui-image/compare/v4.0.28...v4.0.29) (2021-09-28)

### Bug Fixes

* **ios:** removed logs ([53c8e70](https://github.com/nativescript-community/ui-image/commit/53c8e707706c6497fa5b9ae6ac6aea95a25b7a52))

## [4.0.28](https://github.com/nativescript-community/ui-image/compare/v4.0.27...v4.0.28) (2021-09-22)

### Bug Fixes

* **android:** fix for gradle 7.0 ([e602f9f](https://github.com/nativescript-community/ui-image/commit/e602f9f257843fa9ce88c2f31ee9ca1dfbb758b3))

## [4.0.27](https://github.com/nativescript-community/ui-image/compare/v4.0.26...v4.0.27) (2021-08-16)

### Bug Fixes

* **ios:** prevent crash ([66f3c1d](https://github.com/nativescript-community/ui-image/commit/66f3c1df064e0a959d0a335c5e2456684db9cbc6))

## [4.0.26](https://github.com/nativescript-community/ui-image/compare/v4.0.25...v4.0.26) (2021-08-12)

### Bug Fixes

* **android:** broken build ([b581cce](https://github.com/nativescript-community/ui-image/commit/b581cce03f5b1a3e28eb24204a2ae75eeeee800a))

## [4.0.25](https://github.com/nativescript-community/ui-image/compare/v4.0.24...v4.0.25) (2021-08-11)

### Bug Fixes

* **android:** outline / clip support ([e26ab7b](https://github.com/nativescript-community/ui-image/commit/e26ab7b64c90d535ff8a1b7ec2410ef55abffaa6))

### Features

* rewrote corner handling => new props ([805ff37](https://github.com/nativescript-community/ui-image/commit/805ff370b058884b66a91646cff66393e9190f97))

## [4.0.24](https://github.com/nativescript-community/ui-image/compare/v4.0.23...v4.0.24) (2021-05-28)

### Bug Fixes

* ensure nativeview exists [#43](https://github.com/nativescript-community/ui-image/issues/43) ([38dce3f](https://github.com/nativescript-community/ui-image/commit/38dce3f21f8db414469290b87e607e2a35f10e01))

## [4.0.23](https://github.com/nativescript-community/ui-image/compare/v4.0.22...v4.0.23) (2021-03-12)

### Bug Fixes

* **android:** ensure we update hierarchy to handle default stretch setting ([858af97](https://github.com/nativescript-community/ui-image/commit/858af976e2a6ff7b0a8008f80294382746356c6c))

## [4.0.22](https://github.com/nativescript-community/ui-image/compare/v4.0.21...v4.0.22) (2021-02-04)

### Bug Fixes

* **ios:** another fix for loading local image ([da29b66](https://github.com/nativescript-community/ui-image/commit/da29b66693c5690b72c852f0a7e8521b306a8359))

## [4.0.21](https://github.com/nativescript-community/ui-image/compare/v4.0.20...v4.0.21) (2021-01-27)

### Bug Fixes

* **android:** ensure a hierarchy is set for the default “stretch” property value ([c66f8d5](https://github.com/nativescript-community/ui-image/commit/c66f8d54e7aaf4bfcf5c6a7307d2a9a5c18b3b80))

## [4.0.20](https://github.com/nativescript-community/ui-image/compare/v4.0.19...v4.0.20) (2021-01-20)

### Bug Fixes

* **ios:** res image fix ([d792cd9](https://github.com/nativescript-community/ui-image/commit/d792cd9509345b80889a640f04b3841c60dd7a33))

## [4.0.19](https://github.com/nativescript-community/ui-image/compare/v4.0.18...v4.0.19) (2021-01-09)

### Bug Fixes

* **android:** fix for ImageSource stretch not being respected ([6d5d6e9](https://github.com/nativescript-community/ui-image/commit/6d5d6e9333530ac43c50b2739e102b24a98f8d40))

## [4.0.18](https://github.com/nativescript-community/ui-image/compare/v4.0.17...v4.0.18) (2020-12-08)

### Bug Fixes

* ios support ~/ in placeholder ([3e0d75f](https://github.com/nativescript-community/ui-image/commit/3e0d75f06e5a96327449bf2e9f65c3d35515a0be))

## [4.0.17](https://github.com/nativescript-community/ui-image/compare/v4.0.16...v4.0.17) (2020-11-25)

### Bug Fixes

* removed logs ([c277928](https://github.com/nativescript-community/ui-image/commit/c27792880287c45805dce6fbafc19c86db4ffcc8))

## [4.0.16](https://github.com/nativescript-community/ui-image/compare/v4.0.15...v4.0.16) (2020-11-23)

**Note:** Version bump only for package @nativescript-community/ui-image

## [4.0.15](https://github.com/nativescript-community/ui-image/compare/v4.0.14...v4.0.15) (2020-11-22)

**Note:** Version bump only for package @nativescript-community/ui-image

## [4.0.14](https://github.com/nativescript-community/ui-image/compare/v4.0.13...v4.0.14) (2020-11-17)

### Bug Fixes

* ios tried to fix v8 crash + ImageAsset full support ([20a27b0](https://github.com/nativescript-community/ui-image/commit/20a27b080f0bb5296dfd94602075750e1449eb1c))

## [4.0.13](https://github.com/nativescript-community/ui-image/compare/v4.0.12...v4.0.13) (2020-11-09)

### Bug Fixes

* android instantiation error ([5d41e0c](https://github.com/nativescript-community/ui-image/commit/5d41e0c2a1dc756a35c56db6263526dfa1c9d7ad))

## [4.0.12](https://github.com/nativescript-community/ui-image/compare/v4.0.11...v4.0.12) (2020-11-07)

### Bug Fixes

* native android view class to get faster! ([6a46cb0](https://github.com/nativescript-community/ui-image/commit/6a46cb01b9171094e5a6b8368e31e2b85182ba83))

## [4.0.11](https://github.com/nativescript-community/ui-image/compare/v4.0.10...v4.0.11) (2020-10-15)

### Bug Fixes

* ios cleanup size measuring ([d2e3cc6](https://github.com/nativescript-community/ui-image/commit/d2e3cc690fbb3570fe60f32c5d6f4459468749e0))

## [4.0.10](https://github.com/nativescript-community/ui-image/compare/v4.0.9...v4.0.10) (2020-10-07)

### Bug Fixes

* android scale fix ... ([fa5d8fb](https://github.com/nativescript-community/ui-image/commit/fa5d8fb48910c54e69f92c50ab938efd126b2068))
* simplify ratio computation ([8ac3003](https://github.com/nativescript-community/ui-image/commit/8ac3003908c3422a61287605ada0d78018a50a08))

## [4.0.9](https://github.com/nativescript-community/ui-image/compare/v4.0.8...v4.0.9) (2020-10-02)

### Bug Fixes

* another android auto measurement fix ([c79838c](https://github.com/nativescript-community/ui-image/commit/c79838c91d3363bf838f25ee2b5c0c04e99e1881))
* another ios measurement fix ([fc28275](https://github.com/nativescript-community/ui-image/commit/fc282751c11da01a440d73a0bfa0e9556ab54fec))

## [4.0.8](https://github.com/nativescript-community/ui-image/compare/v4.0.7...v4.0.8) (2020-10-02)

### Bug Fixes

* **android:** make fresco version configurable ([bf794e2](https://github.com/nativescript-community/ui-image/commit/bf794e2b9d9d9fd80927d97535f5813069213c35))
* make sure the image sizes correctly in all cases ([e79355f](https://github.com/nativescript-community/ui-image/commit/e79355f01d1beadf97e200653ab0652b7216e47b))
* **ios:** aspectRatio compute fix ([576c164](https://github.com/nativescript-community/ui-image/commit/576c16400eb71c5c7421d73f2be6d23165031e1c))

## [4.0.7](https://github.com/nativescript-community/ui-image/compare/v4.0.6...v4.0.7) (2020-09-22)

### Bug Fixes

* **ios:** ensure latest SDWebImage on iOS ([88db4b6](https://github.com/nativescript-community/ui-image/commit/88db4b6b99dde9a37df3e490a5416da3c82c00b1))

## [4.0.6](https://github.com/nativescript-community/ui-image/compare/v4.0.5...v4.0.6) (2020-09-09)

### Bug Fixes

* **angular:** fix imports ([419d681](https://github.com/nativescript-community/ui-image/commit/419d681268f193bb4a8d94a13298fe6f9f046d36))

## [4.0.5](https://github.com/nativescript-community/ui-image/compare/v4.0.4...v4.0.5) (2020-09-05)

### Bug Fixes

* angular build fix ([afca0e8](https://github.com/nativescript-community/ui-image/commit/afca0e8a03badde75820185dd04a03b5688e5121))

## [4.0.4](https://github.com/nativescript-community/ui-image/compare/v4.0.3...v4.0.4) (2020-07-30)

### Bug Fixes

* **android:** auto size ([f52a0d4](https://github.com/nativescript-community/ui-image/commit/f52a0d412cb45e733d3ccd191de4035cba498c4a))

## [4.0.3](https://github.com/nativescript-community/ui-image/compare/v4.0.2...v4.0.3) (2020-07-29)

**Note:** Version bump only for package @nativescript-community/ui-image

## [4.0.2](https://github.com/nativescript-community/ui-image/compare/v4.0.1...v4.0.2) (2020-07-29)

### Bug Fixes

* weakref import ([6ee24be](https://github.com/nativescript-community/ui-image/commit/6ee24bef55fc08f9efddf4e12dcad4039ff29c94))

## [4.0.1](https://github.com/nativescript-community/ui-image/compare/v4.0.0...v4.0.1) (2020-07-29)

### Bug Fixes

* ios native classes ([a2a23b8](https://github.com/nativescript-community/ui-image/commit/a2a23b88d9cb8e15bcc040b5ff0493bfccfe7e3c))

# [4.0.0](https://github.com/nativescript-community/ui-image/compare/v3.0.12...v4.0.0) (2020-07-29)

**Note:** Version bump only for package @nativescript-community/ui-image

## [3.0.12](https://github.com/nativescript-community/ui-image/compare/v3.0.11...v3.0.12) (2020-07-29)

**Note:** Version bump only for package @nativescript-community/ui-image

## [3.0.11](https://github.com/nativescript-community/ui-image/compare/v3.0.10...v3.0.11) (2020-05-27)

### Bug Fixes

* **android:** fix crash on R emulator (fresco issue) ([2a4f2b0](https://github.com/nativescript-community/ui-image/commit/2a4f2b05c6bfd487bcc708ee5c797eb0d1efe753))

## [3.0.10](https://github.com/nativescript-community/ui-image/compare/v3.0.9...v3.0.10) (2020-05-21)

**Note:** Version bump only for package @nativescript-community/ui-image

## [3.0.9](https://github.com/nativescript-community/ui-image/compare/v3.0.8...v3.0.9) (2020-05-21)

### Bug Fixes

* sideEffects for tree shacking ([55329a0](https://github.com/nativescript-community/ui-image/commit/55329a00fcab2110a99e96497d134ed04c082e02))

## [3.0.8](https://github.com/nativescript-community/ui-image/compare/v3.0.7...v3.0.8) (2020-05-21)

### Bug Fixes

* esm using import for tree shaking ([ae5e438](https://github.com/nativescript-community/ui-image/commit/ae5e438a8d7bbce19825519a303cf817cda56377))

## [3.0.7](https://github.com/nativescript-community/ui-image/compare/v3.0.6...v3.0.7) (2020-05-21)

### Bug Fixes

* full esm support ([3a4ea9b](https://github.com/nativescript-community/ui-image/commit/3a4ea9be6342313763f7fb2c5bbec57915155721))

## [3.0.6](https://github.com/nativescript-community/ui-image/compare/v3.0.5...v3.0.6) (2020-04-27)

### Bug Fixes

* **ios:** bump dep ([6bae2f1](https://github.com/nativescript-community/ui-image/commit/6bae2f1f0bce88fe216ed89a1e29ef99ee3b2645))

### Features

* noCache property ([11fcd32](https://github.com/nativescript-community/ui-image/commit/11fcd32c30c1643db12bf664a1171aae414b0c90))

## [3.0.5](https://github.com/nativescript-community/ui-image/compare/v3.0.4...v3.0.5) (2020-03-30)

### Bug Fixes

* removed logs ([f42926c](https://github.com/nativescript-community/ui-image/commit/f42926ce5d06d713cf744334e44f443cfcbb88f6))

## [3.0.4](https://github.com/nativescript-community/ui-image/compare/v3.0.3...v3.0.4) (2020-03-30)

### Bug Fixes

* ensure hierarchy is updated before request image ([e9706da](https://github.com/nativescript-community/ui-image/commit/e9706da474ec3a8f41a5e87d41e8f69bcb849105))

## [3.0.3](https://github.com/nativescript-community/ui-image/compare/v3.0.2...v3.0.3) (2020-03-28)

### Bug Fixes

* no need to call initialize in lauch event ([540945a](https://github.com/nativescript-community/ui-image/commit/540945a52c329baf7c11777cdc0fc8ed1658d1ae))

## [3.0.2](https://github.com/nativescript-community/ui-image/compare/v3.0.1...v3.0.2) (2020-03-27)

### Bug Fixes

* updated package and deps ([499bbe7](https://github.com/nativescript-community/ui-image/commit/499bbe79852a2976255c17f2fe3f71180c9c6eaa))

## [3.0.1](https://github.com/nativescript-community/ui-image/compare/v3.0.0...v3.0.1) (2019-12-16)

### Bug Fixes

* **issue 22:** Scale placeholder image scale ([6320eb9](https://github.com/nativescript-community/ui-image/commit/6320eb92828a227837ae54e79ff712300abb6b6f))

# [3.0.0](https://github.com/nativescript-community/ui-image/compare/v2.2.5...v3.0.0) (2019-11-19)

**Note:** Version bump only for package @nativescript-community/ui-image

## [2.2.5](https://github.com/nativescript-community/ui-image/compare/v2.2.4...v2.2.5) (2019-08-27)

### Bug Fixes

* correct required ios version ([e5e6ceb](https://github.com/nativescript-community/ui-image/commit/e5e6ceb))
* prevent multiple initialize on android ([a868d10](https://github.com/nativescript-community/ui-image/commit/a868d10))

## [2.2.4](https://github.com/nativescript-community/ui-image/compare/v2.2.3...v2.2.4) (2019-08-26)

### Bug Fixes

* removed unwanted logs ([ba9bbb4](https://github.com/nativescript-community/ui-image/commit/ba9bbb4))

## [2.2.3](https://github.com/nativescript-community/ui-image/compare/v2.2.2...v2.2.3) (2019-08-21)

### Bug Fixes

* support ImageSource for uris ([6e7aff6](https://github.com/nativescript-community/ui-image/commit/6e7aff6))

## [2.2.2](https://github.com/nativescript-community/ui-image/compare/v2.2.1...v2.2.2) (2019-08-01)

### Bug Fixes

* clear image if src is null ([5430c13](https://github.com/nativescript-community/ui-image/commit/5430c13))

## [2.2.1](https://github.com/nativescript-community/ui-image/compare/v2.2.0...v2.2.1) (2019-08-01)

### Bug Fixes

* fixed typings ([b85ca3d](https://github.com/nativescript-community/ui-image/commit/b85ca3d))

# [2.2.0](https://github.com/nativescript-community/ui-image/compare/v2.1.4...v2.2.0) (2019-08-01)

### Bug Fixes

* correctly check params ([b4cbf71](https://github.com/nativescript-community/ui-image/commit/b4cbf71))
* n 6 requirement ([7b54541](https://github.com/nativescript-community/ui-image/commit/7b54541))

### Features

* support ImageAsset and ImageSource ([9c1d25c](https://github.com/nativescript-community/ui-image/commit/9c1d25c))
* update to fresco 2 / androidx ([6a25f08](https://github.com/nativescript-community/ui-image/commit/6a25f08))

## [2.1.4](https://github.com/nativescript-community/ui-image/compare/1.6.0...2.1.4) (2019-06-13)

### Bug Fixes

* crash on app bundle ([7fd5bc6](https://github.com/nativescript-community/ui-image/commit/7fd5bc6))

### Features

* isInDiskCache ([c07eebc](https://github.com/nativescript-community/ui-image/commit/c07eebc))
* prefetching to disk and memory cache ([8cfc296](https://github.com/nativescript-community/ui-image/commit/8cfc296))
