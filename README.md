# Portfolio

My website: <https://my-portfolio-qz59.vercel.app>. It is a static site built with
[Astro](https://astro.build). The only JavaScript is the theme switch and the small ledger on the bank project page.

## Run it

Needs Node 22.23 or newer.

```sh
npm install
npm run dev      # work on it at http://localhost:4321
npm run build    # type check, build, then check links and metadata
npm run assets   # after a build: remake the résumé PDF and social image (needs Google Chrome)
npm run lint     # check formatting
```

## Where things are

| Path                    | What it holds                                            |
| ----------------------- | -------------------------------------------------------- |
| `src/data/profile.ts`   | Jobs, education and skills, used by home page and résumé |
| `src/data/work.ts`      | The list of projects                                     |
| `src/pages/work/`       | One page per case study                                  |
| `src/styles/global.css` | Colours, type and the two-column layout                  |
| `public/theme.js`       | The light and dark switch                                |
| `vercel.json`           | Hosting settings and security headers                    |

To update the résumé, edit `profile.ts` or `work.ts`, then run `npm run build`, `npm run assets` and
`npm run build` again so that the new PDF is included.

The typeface is Schibsted Grotesk, under the SIL Open Font License (`src/assets`).
