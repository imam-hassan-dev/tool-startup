const sharp = require('sharp');
const potrace = require('potrace');
const fs = require('fs');

async function convertImage(inputPath, outputPath, inputExt, outputExt) {
  if (outputExt === 'svg') {
    // Basic conversion to SVG using potrace
    return new Promise((resolve, reject) => {
      potrace.trace(inputPath, function(err, svg) {
        if (err) return reject(err);
        fs.writeFileSync(outputPath, svg);
        resolve();
      });
    });
  }

  // Handle standard image conversions
  const pipeline = sharp(inputPath);

  switch (outputExt) {
    case 'jpg':
    case 'jpeg':
      pipeline.jpeg({ quality: 90 });
      break;
    case 'png':
      pipeline.png();
      break;
    case 'webp':
      pipeline.webp({ quality: 90 });
      break;
    default:
      throw new Error(`Unsupported output image format: ${outputExt}`);
  }

  await pipeline.toFile(outputPath);
}

module.exports = { convertImage };
