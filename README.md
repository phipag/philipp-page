# Philipp Page

A single-page portfolio built with Next.js, React and Tailwind CSS.

## Local development

Use the Node version in `.nvmrc`. Install dependencies with `npm ci`, then start the development server with `npm run dev`.

Run `npm run lint` and `npm run build` before deployment. AWS Amplify serves the static export from `out/`. To preview that directory locally, run `python3 -m http.server 4311 --bind 127.0.0.1 --directory out`.

## Zürich terrain

The map uses [swissALTI3D](https://www.swisstopo.admin.ch/en/height-model-swissalti3d) © swisstopo. The source tiles cover Swiss LV95 eastings 2,673,000–2,688,000 and northings 1,240,000–1,252,000. The local dataset contains simplified 20 m contour lines and the lake shoreline. The renderer exaggerates the height for the scroll animation.

The map, section navigation and expandable experience entries respect reduced motion. Check these interactions at phone and desktop widths when changing the layout.
