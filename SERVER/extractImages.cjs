const { exportImages } = require('pdf-export-images');
const path = require('path');

async function extract() {
    try {
        const outDir = path.resolve('../CLIENT/public/pdf-images');
        await exportImages('The Trikaya.pdf', outDir);
        await exportImages('DOC-20260117-WA0012..pdf', outDir);
        console.log("Images extracted successfully.");
    } catch(e) {
        console.error(e);
    }
}
extract();
