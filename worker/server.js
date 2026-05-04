require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { processFile } = require('./services/jobProcessor');
const fs = require('fs');
const path = require('path');
const os = require('os');

const app = express();

// Allow frontend domains, or all for development
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8080;

const upload = multer({ 
  dest: os.tmpdir(),
  limits: { fileSize: 20 * 1024 * 1024 } // 20MB limit for free tier
});

app.post('/api/convert', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }

  const { type } = req.body;
  if (!type) {
    return res.status(400).send('Missing conversion type.');
  }

  try {
    const outputFilePath = await processFile(req.file.path, req.file.originalname, type);
    
    // Extract new filename
    const newFileName = `converted_${path.basename(req.file.originalname, path.extname(req.file.originalname))}.${type.split('-to-')[1]}`;

    // Send file back to client
    res.download(outputFilePath, newFileName, (err) => {
      // Cleanup files after sending
      if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      if (fs.existsSync(outputFilePath)) fs.unlinkSync(outputFilePath);
      
      if (err) {
        console.error('Error sending file:', err);
      }
    });
  } catch (err) {
    console.error('Conversion error:', err);
    // Cleanup input file on error
    if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    res.status(500).send({ error: err.message });
  }
});

app.get('/health', (req, res) => {
  res.status(200).send('Worker is healthy');
});

app.listen(PORT, () => {
  console.log(`Worker listening on port ${PORT}`);
});
