const fs = require('fs');
const path = require('path');
const Pdf = require('../models/Pdf');
const { Op } = require('sequelize');

exports.uploadPdf = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { originalname, filename, size } = req.file;
    let { title, category } = req.body;

    if (!title) {
      title = originalname.replace('.pdf', '');
    }

    const newPdf = await Pdf.create({
      title,
      filename,
      size,
      category: category || 'Uncategorized',
    });

    res.status(201).json(newPdf);
  } catch (error) {
    console.error('Error uploading PDF:', error);
    res.status(500).json({ error: 'Failed to upload PDF' });
  }
};

exports.getPdfs = async (req, res) => {
  try {
    const { search } = req.query;
    let whereCondition = {};

    if (search) {
      whereCondition = {
        [Op.or]: [
          { title: { [Op.like]: `%${search}%` } },
          { category: { [Op.like]: `%${search}%` } }
        ]
      };
    }

    const pdfs = await Pdf.findAll({
      where: whereCondition,
      order: [['upload_date', 'DESC']]
    });

    res.json(pdfs);
  } catch (error) {
    console.error('Error fetching PDFs:', error);
    res.status(500).json({ error: 'Failed to fetch PDFs' });
  }
};

exports.updatePdf = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category } = req.body;

    const pdf = await Pdf.findByPk(id);
    if (!pdf) {
      return res.status(404).json({ error: 'PDF not found' });
    }

    if (title) pdf.title = title;
    if (category) pdf.category = category;

    await pdf.save();
    res.json(pdf);
  } catch (error) {
    console.error('Error updating PDF:', error);
    res.status(500).json({ error: 'Failed to update PDF' });
  }
};

exports.deletePdf = async (req, res) => {
  try {
    const { id } = req.params;

    const pdf = await Pdf.findByPk(id);
    if (!pdf) {
      return res.status(404).json({ error: 'PDF not found' });
    }

    const filePath = path.join(__dirname, '..', 'uploads', pdf.filename);
    
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await pdf.destroy();
    res.json({ message: 'PDF deleted successfully' });
  } catch (error) {
    console.error('Error deleting PDF:', error);
    res.status(500).json({ error: 'Failed to delete PDF' });
  }
};

exports.downloadPdf = async (req, res) => {
  try {
    const { id } = req.params;
    
    const pdf = await Pdf.findByPk(id);
    if (!pdf) {
      return res.status(404).json({ error: 'PDF not found' });
    }

    const filePath = path.join(__dirname, '..', 'uploads', pdf.filename);
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found on server' });
    }

    res.download(filePath, pdf.title.endsWith('.pdf') ? pdf.title : `${pdf.title}.pdf`);
  } catch (error) {
    console.error('Error downloading PDF:', error);
    res.status(500).json({ error: 'Failed to download PDF' });
  }
};

exports.previewPdf = async (req, res) => {
  try {
    const { id } = req.params;
    
    const pdf = await Pdf.findByPk(id);
    if (!pdf) {
      return res.status(404).json({ error: 'PDF not found' });
    }

    const filePath = path.join(__dirname, '..', 'uploads', pdf.filename);
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found on server' });
    }

    // Set content type to application/pdf so browser renders it instead of downloading
    res.contentType('application/pdf');
    res.sendFile(filePath);
  } catch (error) {
    console.error('Error previewing PDF:', error);
    res.status(500).json({ error: 'Failed to preview PDF' });
  }
};
