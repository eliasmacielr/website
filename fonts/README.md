# Fonts

Latin subsets of CMU Serif (regular, italic, bold), loaded in `app/layout.tsx`.
The source is the [`computer-modern`](https://www.npmjs.com/package/computer-modern)
npm package, version 0.1.3. The full files are 160-220 KB each because they also
cover Cyrillic, Greek, and Vietnamese. See `OFL.txt` for the license.

To rebuild one, for example to add characters, run this on the package's file
(`pip install fonttools brotli`):

```sh
pyftsubset cmu-serif-500-roman.woff2 --flavor=woff2 --no-hinting \
  --unicodes='U+0020-007E,U+00A0-00FF,U+0152,U+0153,U+2010-2015,U+2018-201E,U+2022,U+2026,U+20AC,U+2122,U+2212' \
  --output-file=cmu-serif-latin-500-roman.woff2
```
