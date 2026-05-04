const path = require('path');
const os = require('os');

const { convertImage } = require('./image');
const { convertVideo } = require('./video');
const { convertDocument } = require('./document');

async function processFile(inputFilePath, originalName, type) {
  const [inputExt, outputExt] = type.split('-to-');
  const tempDir = os.tmpdir();
  const outputFilePath = path.join(tempDir, `output_${Date.now()}.${outputExt}`);

  const category = getCategory(inputExt, outputExt);

  if (category === 'image') {
    await convertImage(inputFilePath, outputFilePath, inputExt, outputExt);
  } else if (category === 'video' || category === 'audio') {
    await convertVideo(inputFilePath, outputFilePath, inputExt, outputExt);
  } else if (category === 'document') {
    await convertDocument(inputFilePath, outputFilePath, inputExt, outputExt);
  } else {
    throw new Error(`Unsupported conversion type: ${type}`);
  }

  return outputFilePath;
}

function getCategory(input, output) {
  const imageTypes = ['png', 'jpg', 'jpeg', 'webp', 'heic', 'raw', 'dng', 'svg'];
  const videoAudioTypes = ['mp4', 'mov', 'wav', 'mp3', 'gif'];
  const docTypes = ['pdf', 'docx', 'text', 'ppt', 'excel', 'html'];

  if (imageTypes.includes(input) && imageTypes.includes(output)) return 'image';
  if ((videoAudioTypes.includes(input) || imageTypes.includes(input)) && videoAudioTypes.includes(output)) return 'video';
  if (videoAudioTypes.includes(input) && imageTypes.includes(output)) return 'video';
  if (docTypes.includes(input) || docTypes.includes(output)) return 'document';
  return 'unknown';
}

module.exports = { processFile };
