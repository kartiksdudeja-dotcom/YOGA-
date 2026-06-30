const fs = require('fs');
const pdfParse = require('pdf-parse');

async function extractText() {
    try {
        const file1 = fs.readFileSync('The Trikaya.pdf');
        const data1 = await pdfParse(file1);
        fs.writeFileSync('pdf-text-trikaya.txt', data1.text);
        
        const file2 = fs.readFileSync('DOC-20260117-WA0012..pdf');
        const data2 = await pdfParse(file2);
        fs.writeFileSync('pdf-text-doc.txt', data2.text);
        
        console.log("PDF text extracted successfully.");
    } catch (e) {
        console.error(e);
    }
}

extractText();
