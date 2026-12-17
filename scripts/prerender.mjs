import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const ssrEntryPath = path.resolve(rootDir, '.prerender-tmp/entry-server.js');
const indexHtmlPath = path.resolve(rootDir, 'dist/index.html');

const { render } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = render();

const template = fs.readFileSync(indexHtmlPath, 'utf-8');
if (!template.includes('<!--app-html-->')) {
  throw new Error('Missing <!--app-html--> placeholder in dist/index.html');
}

const finalHtml = template.replace('<!--app-html-->', appHtml);
fs.writeFileSync(indexHtmlPath, finalHtml, 'utf-8');
fs.rmSync(path.resolve(rootDir, '.prerender-tmp'), { recursive: true, force: true });

console.log(`Pre-rendered dist/index.html (${Buffer.byteLength(finalHtml, 'utf-8')} bytes)`);
