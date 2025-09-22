# Coloria

A lightweight Alpine.js wrapper for the [Coloris](https://github.com/melloware/coloris) color picker library.

## Features
- Seamless integration of Coloris with Alpine.js components
- Easy configuration via Alpine data attributes
- Supports all Coloris options and events
- Sensible defaults for quick setup

## Installation

```
npm install coloria
```

## Usage

1. Import and register the plugin with Alpine.js:

```js
import Alpine from 'alpinejs';
import coloria from 'coloria';

Alpine.plugin(coloria);
Alpine.start();
```

2. Use the `x-data` directive in your HTML:

```html
<input x-data="coloria({ el: $el, theme: 'large', onChange(color) { console.log(color); } })" type="text" />
```

### Options
- `el`: The target element (default: `$el`)
- `themeMode`: Coloris theme mode (`'auto'`, `'dark'`, `'light'`)
- `theme`: Coloris theme (`'large'`, `'small'`, etc.)
- `swatches`: Array of color swatches
- `onChange`: Callback when color changes

For a full list of available options, see the [official Coloris documentation](https://github.com/mdbassit/Coloris).

> 
> All Coloris options are supported.
>

## Example

```html
<input x-data="coloria({ swatches: ['#264653', '#2a9d8f'] })" type="text" />
```

## License
MIT
