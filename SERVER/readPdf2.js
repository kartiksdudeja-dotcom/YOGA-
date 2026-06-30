import fs from 'fs';
import PDFParser from "pdf2json";

function extract(filename, outname) {
    const pdfParser = new PDFParser(this, 1);
    pdfParser.on("pdfParser_dataError", errData => console.error(errData.parserError));
    pdfParser.on("pdfParser_dataReady", pdfData => {
        fs.writeFileSync(outname, pdfParser.getRawTextContent());
        console.log(`Extracted: ${outname}`);
    });
    pdfParser.loadPDF(filename);
}

extract("The Trikaya.pdf", "pdf-text-trikaya.txt");
extract("DOC-20260117-WA0012..pdf", "pdf-text-doc.txt");
