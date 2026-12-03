
const path = require('path')
const fs = require('fs/promises');
const PdfParse = require('pdf-parse');
const loadDocument = async (filePath)=>{
  try {
    if (!filePath) {
      throw new Error('File path is required');
    }


    const extension = path.extname(filePath).toLowerCase()

    console.log('Received File Path:', filePath);
    console.log('Detected Extension:', extension);

    let text = ""

    if (extension === '.pdf') {
      const buffer = await fs.readFile(filePath)
      const pdfData = await PdfParse(buffer)

      text = pdfData.text
    } else if (extension === '.txt') {

      text = await fs.readFile(filePath, 'utf-8');

      
    } else {
       throw new Error(
         'Unsupported file format. Only PDF and TXT are allowed.',
       );
    }

    if (!text.trim()) {
      throw new Error('No readable text found in document');
    
    }

    return {
      text: text.trim(),
      metadata: {
        source: path.basename(filePath),
        fileType: extension.replace('.', ''),
      },
    };
  } catch (error) {
     console.error('Document Loading Error:', error.message);
     throw error;
  }
}


module.exports = loadDocument;
