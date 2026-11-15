import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Upload from './models/Upload.js';
import Chunk from './models/Chunk.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPLOAD_DIR = path.join(__dirname, 'uploads');

const MAX_AGE_MS = 24 * 60 * 60 * 1000; // 24 Hours

export const cleanupOldUploads = async () => {
    try {
        const cutoffTime = new Date(Date.now() - MAX_AGE_MS);

        // Find old uploads that are not completed
        const oldUploads = await Upload.find({
            status: { $in: ['UPLOADING', 'FAILED', 'PROCESSING'] },
            updatedAt: { $lt: cutoffTime }
        });

        for (const upload of oldUploads) {

            // Delete the temporary file
            const filePath = path.join(UPLOAD_DIR, upload.uploadId);

            await fs.promises.rm(filePath, { force: true });

            // Delete associated chunk records
            await Chunk.deleteMany({ uploadId: upload._id });

            // Delete upload record
            await Upload.deleteOne({ _id: upload._id });

            console.log(`Cleaned up old upload: ${upload.uploadId}`);
        }

    } catch (err) {
        console.error('Cleanup Error:', err);
    }
};