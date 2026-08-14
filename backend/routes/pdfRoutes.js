const express = require('express');
const multer = require('multer');
const path = require('path');
const pdfController = require('../controllers/pdfController');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDFs are allowed'));
    }
  }
});

router.post('/upload', upload.single('file'), pdfController.uploadPdf);
router.get('/', pdfController.getPdfs);
router.put('/:id', pdfController.updatePdf);
router.delete('/:id', pdfController.deletePdf);
router.get('/download/:id', pdfController.downloadPdf);
router.get('/preview/:id', pdfController.previewPdf);

module.exports = router;
