# Third-Party Notices

Masthead is released under the [MIT License](LICENSE). This file lists the work of others that is part of this repository and the gem, followed by the libraries a generated site loads from a CDN.

## Included in this repository

| Name and version | License | Where |
| :-- | :-- | :-- |
| [Chirpy (jekyll-theme-chirpy) 7.2.4](https://github.com/cotes2020/jekyll-theme-chirpy) | MIT | The theme Masthead is a modified version of. Most layouts, includes, scripts, styles and locale files. |
| [Bootstrap 5.3.3](https://github.com/twbs/bootstrap) | MIT | Unused rules removed in `_sass/vendors/_bootstrap.scss`; parts bundled in `assets/js/dist/*.js`. |
| [Popper 2.11.8 (@popperjs/core)](https://github.com/floating-ui/floating-ui) | MIT | Bundled in `assets/js/dist/*.js` as a dependency of Bootstrap tooltips. |
| [Babel 7 helpers](https://github.com/babel/babel) | MIT | Small helper functions that the compiler inlines in `assets/js/dist/*.js`. |
| [jekyll-compress-html 3.2.0 (as stated in the file)](https://github.com/penibelst/jekyll-compress-html) | MIT | `_layouts/compress.html`, unchanged from Chirpy. |

No font or icon files are included. The favicons, `assets/img/avatar.png` and the pictures in `assets/img/covers` were drawn for Masthead and are covered by its MIT License. Chirpy's avatar, favicons and sample images are not used.

## Loaded from a CDN, not included

A generated site links to these files. They are not distributed with the theme. The addresses are in `_data/origin/cors.yml`.

| Name and version | License | Source |
| :-- | :-- | :-- |
| Noto Sans KR | OFL-1.1 | [Google Fonts](https://fonts.google.com/noto/specimen/Noto+Sans+KR) |
| Font Awesome Free 6.7.1 | CC-BY-4.0 (icons), OFL-1.1 (fonts), MIT (code) | [fontawesome.com](https://fontawesome.com/license/free) |
| Tocbot 4.32.2 | MIT | [tscanlin/tocbot](https://github.com/tscanlin/tocbot) |
| Simple-Jekyll-Search 1.10.0 | MIT | [christian-fei/Simple-Jekyll-Search](https://github.com/christian-fei/Simple-Jekyll-Search) |
| Mermaid 11.4.0 | MIT | [mermaid-js/mermaid](https://github.com/mermaid-js/mermaid) |
| Day.js 1.11.13 | MIT | [iamkun/dayjs](https://github.com/iamkun/dayjs) |
| GLightbox 3.3.0 | MIT | [biati-digital/glightbox](https://github.com/biati-digital/glightbox) |
| loading-attribute-polyfill 2.1.1 | MIT | [mfranzke/loading-attribute-polyfill](https://github.com/mfranzke/loading-attribute-polyfill) |
| clipboard.js 2.0.11 | MIT | [zenorocha/clipboard.js](https://github.com/zenorocha/clipboard.js) |
| MathJax 3.2.2 | Apache-2.0 | [mathjax/MathJax](https://github.com/mathjax/MathJax) |

Bootstrap 5.3.3 is also loaded from the CDN in development mode. The optional Mastodon share button, off by default, loads share-to-mastodon (MIT).

Jekyll and its plugins are installed by Bundler under their own licenses.

## License texts

### Chirpy (jekyll-theme-chirpy) 7.2.4

```text
The MIT License (MIT)

Copyright (c) 2019 Cotes Chung

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Bootstrap 5.3.3

```text
The MIT License (MIT)

Copyright (c) 2011-2024 The Bootstrap Authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

### Popper 2.11.8 (@popperjs/core)

```text
The MIT License (MIT)

Copyright (c) 2019 Federico Zivolo

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

### Babel 7 helpers

```text
MIT License

Copyright (c) 2014-present Sebastian McKenzie and other contributors

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

### jekyll-compress-html 3.2.0 (as stated in the file)

```text
The MIT License (MIT)

Copyright (c) 2014 Anatol Broder

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
