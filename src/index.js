import "@melloware/coloris/dist/coloris.css";
import Coloris from "@melloware/coloris";

export default function (Alpine) {
    Alpine.data('coloria', (options) => ({
        init() {
            Coloris.init();

            Coloris({
                el: options.el || $el,
                themeMode: options.themeMode || 'auto',
                theme: options.theme || 'large',
                swatches: options.swatches || [
                    '#264653',
                    '#2a9d8f',
                    '#e9c46a',
                    '#f4a261',
                    '#e76f51',
                    '#d62828',
                    '#f77f00',
                    '#fcbf49',
                    '#eae2b7',
                    '#8ac926',
                    '#1982c4',
                    '#6a4c93',
                ],
                onChange: (options.onChange || function (color) {
                    this.$el.value = color;
                }).bind(this),
                ...options,
            });
        }
    }));
};