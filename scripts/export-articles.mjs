// Exports all articles from resources/js/newsData.ts (via utils/articles.ts)
// to database/data/articles.json so the ArticlesSeeder can import them.
// Image imports are stubbed to their public /assets/images/ URL.
import { build } from 'esbuild';
import { mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const outfile = '/tmp/articles-bundle.mjs';

await build({
    entryPoints: ['resources/js/utils/articles.ts'],
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile,
    logLevel: 'warning',
    plugins: [
        {
            name: 'stub-image-assets',
            setup(b) {
                b.onResolve({ filter: /\.(jpe?g|png|webp|gif|svg|avif)$/ }, (args) => ({
                    path: args.path,
                    namespace: 'asset',
                }));
                b.onLoad({ filter: /.*/, namespace: 'asset' }, (args) => ({
                    contents: `export default "/assets/images/${args.path.split('/').pop()}";`,
                    loader: 'js',
                }));
            },
        },
    ],
});

const { getAllArticles } = await import(pathToFileURL(outfile).href);
const articles = getAllArticles();

mkdirSync('database/data', { recursive: true });
writeFileSync('database/data/articles.json', JSON.stringify(articles, null, 2));
console.log(`Exported ${articles.length} articles to database/data/articles.json`);
