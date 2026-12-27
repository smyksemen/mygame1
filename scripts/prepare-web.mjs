import { mkdir, copyFile } from 'node:fs/promises';

await mkdir('www', { recursive: true });
await copyFile('gorodskoy-zabeg.html', 'www/index.html');
await copyFile('manifest.webmanifest', 'www/manifest.webmanifest');
await copyFile('icon.svg', 'www/icon.svg');
console.log('Prepared local game files in www/.');
