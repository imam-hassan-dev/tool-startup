const libre = require('libreoffice-convert');
libre.convertAsync = require('util').promisify(libre.convert);
const fs = require('fs');

async function convertDocument(inputPath, outputPath, inputExt, outputExt) {
  const inputBuffer = fs.readFileSync(inputPath);
  
  try {
    const outputBuffer = await libre.convertAsync(inputBuffer, `.${outputExt}`, undefined);
    fs.writeFileSync(outputPath, outputBuffer);
  } catch (error) {
    throw new Error(`LibreOffice conversion failed: ${error.message}`);
  }
}

module.exports = { convertDocument };
