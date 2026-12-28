# Altipio

[Home](https://altipio.github.io/) · [Fly Altipio RC](https://altipio.github.io/altipio-rc/) · [Simulator source](https://github.com/altipio/altipio-rc)

The home page is plain HTML, CSS, SVG and a small language switcher. Its share menu holds plain links to the networks, opened only by the visitor, and phones use the sharing sheet of the system. It has no build step, analytics, external assets or service worker. It does not read simulator storage. The English links also work without scripts. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) logs network addresses for security.

Run `node check.mjs`, then serve `site/` as the document root. Mount the simulator build at `/altipio-rc/` to test the handoff. Check every language on a narrow phone and with a keyboard. To add a language, add its entry in `site/language.js`: its own name, `ltr` or `rtl`, then every text in the order of the English ones. The check fails if one is missing. For another published project, add a section to the main element with its own heading, links and translations.

[MIT license](LICENSE) · [Artwork credits](NOTICE)
