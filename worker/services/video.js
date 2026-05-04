const ffmpeg = require('fluent-ffmpeg');

async function convertVideo(inputPath, outputPath, inputExt, outputExt) {
  return new Promise((resolve, reject) => {
    let command = ffmpeg(inputPath);

    if (outputExt === 'mp3') {
      command = command.toFormat('mp3').audioBitrate('192k');
    } else if (outputExt === 'gif') {
      command = command.toFormat('gif').fps(10).size('320x?');
    } else if (outputExt === 'mp4') {
      command = command.toFormat('mp4').videoCodec('libx264');
    } else if (outputExt === 'jpg' || outputExt === 'png') {
      command = command.seekInput('00:00:01').outputOptions('-vframes 1').output(outputPath);
      // Setup output without save() since .output() was used
      command
        .on('end', () => resolve())
        .on('error', (err) => reject(err))
        .run();
      return;
    } else {
      command = command.toFormat(outputExt);
    }

    command
      .on('end', () => resolve())
      .on('error', (err) => reject(err))
      .save(outputPath);
  });
}

module.exports = { convertVideo };
