// src/modules/outlet/api/v1/controllers/uploadController.js

import path from 'path';
import fs from 'fs/promises';
import CsvImportService from '../../../services/CsvImportService.js';

const UploadController = {
  async uploadCsv(req, res, next) {
    try {
      console.log('[UploadCSV] File info:', req.file);

      if (!req.file) {
        const error = new Error('CSV file is required');
        error.status = 400;
        throw error;
      }

      const csvFilePath = path.resolve(req.file.path);
      console.log('[UploadCSV] File path:', csvFilePath);

      await CsvImportService.importOutletsFromCsv(csvFilePath);
      await fs.unlink(csvFilePath); // delete file after processing

      console.log('[UploadCSV] Successfully processed and deleted file');
      res.status(200).json({ message: 'CSV file processed successfully' });
    } catch (err) {
      console.error('[UploadCSV] Error:', err);
      next(err);
    }
  }
};

export default UploadController;
