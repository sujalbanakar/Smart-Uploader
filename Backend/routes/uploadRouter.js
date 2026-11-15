import express from 'express';
import { initUpload, uploadChunk, completeUpload } from '../controllers/uploadController.js';

const router = express.Router();

router.post('/init', initUpload);
router.post('/chunk', uploadChunk);
router.post('/complete', completeUpload);

export default router;