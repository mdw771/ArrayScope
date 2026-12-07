# Changelog

## 0.5.0

- Added multidimensional NPY stacks in scalar and RGB/RGBA modes, with support for both C-order and Fortran-order arrays.
- Added a separate slider for each leading axis. For example, a `4 × 5 × 128 × 128` array has two independent slice sliders.
- Expanded **Keep dimensions** to open higher-dimensional NPY arrays as scalar stacks and to provide page and row sliders for multipage color TIFFs.

## 0.4.0

- Added a Tools → Transform submenu with Log, Log10, Exp, Add, Subtract, Multiply, and Divide operations.
- Added operand dialogs for arithmetic transforms, including finite-number validation and division-by-zero protection.
- Applied transforms consistently to rendering, pixel samples, histograms, statistics, and line profiles while preserving the source file.
- Added sequential transforms, Reset Transforms, and transform persistence across viewer sessions.

## 0.3.0

- Added RGB/RGBA TIFF display, including transparency and color stacks.
- Added a channel-interpretation prompt for NPY arrays ending in size 3 or 4 and RGB/RGBA TIFFs.
- Added RGB/RGBA sampling and luminance-based statistics, histograms, and line profiles.

## 0.2.3

- Fixed viewer state, including the dynamic range, current stack slice, zoom and pan, selection, colormap, and complex display mode, being reset when switching between image tabs.

## 0.2.2

- Removed the steppers in the dynamic range input fields.
- Changed the dynamic range values to apply only when Enter is hit or when the input field loses focus.
- Allow negative value input and prevented the `-` key from triggering zoom-out.

## 0.2.1

- Adjusted project description and readme file.

## 0.2.0

- Added a VS Code-themed menu bar with File, View, Tools, and Help actions.
- Added manual image registration using draggable, progressively tiled NPY/TIFF overlays with transparency and position controls.
- Added full-resolution line profile plots with one-pixel sampling and linear interpolation; complex images display both magnitude and phase. Use `Ctrl+K` (`Cmd+K` on macOS).
- Added live selection measurements, including bounds and dimensions for areas, ellipse centers, and line endpoints, length, and angle.
- Added more keyboard shortcuts.
- Added a Help item to show all available keyboard shortcuts. 

## 0.1.0

- Initial read-only NPY and grayscale TIFF custom editor.
- Progressive extension-host overview/tile protocol and bounded local/remote caches.
- WebGL2 scalar and synchronized complex rendering.
- Selection, sampling, stack navigation, histograms, auto contrast, and statistics.
- Unit, browser-harness, and VS Code extension-host smoke tests.
