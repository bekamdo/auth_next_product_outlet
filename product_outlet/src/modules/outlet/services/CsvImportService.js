// src/modules/outlet/services/CsvImportService.js

import csvParser from 'csv-parser';
import fs from 'fs';
import OutletService from './OutletService.js';

const importOutletsFromCsv = async (csvFilePath) => {
  const results = { success: [], failed: [] };

  console.log('[CSV Import] Starting import from:', csvFilePath);

  return new Promise((resolve, reject) => {
    const stream = fs.createReadStream(csvFilePath).pipe(csvParser());

    stream.on('data', async (row) => {
      stream.pause(); // prevent overlap during async operation

      try {
        console.log('[CSV Import] Processing row:', row);
        const created = await OutletService.createOutlet(row);
        results.success.push(created);
      } catch (e) {
        console.error('[CSV Import] Failed row:', row, '| Error:', e.message);
        results.failed.push({ row, error: e.message });
      } finally {
        stream.resume();
      }
    });

    stream.on('end', () => {
      console.log('[CSV Import] Completed:', {
        success: results.success.length,
        failed: results.failed.length
      });
      resolve(results);
    });

    stream.on('error', (err) => {
      console.error('[CSV Import] Stream error:', err.message);
      reject(err);
    });
  });
};

export default {
  importOutletsFromCsv
};
