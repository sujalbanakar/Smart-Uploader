import express from "express";
import cors from 'cors';
import db from './config/mongoose-connection.js';
import uploadRouter from './routes/uploadRouter.js';
import dotenv from 'dotenv';
import { cleanupOldUploads } from './cleanup.js';
import './config/env.js';

const PORT  =Number(process.env.PORT) || 5000;

dotenv.config();

const app = express();

// Middleware
app.use(cors()); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.raw({ 
  type: 'application/octet-stream', 
  limit: '10mb' 
}));

// Routes
app.use('/api/upload', uploadRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Run cleanup when MongoDB connection is ready
db.once('open', () => {
    cleanupOldUploads();
    setInterval(cleanupOldUploads, 60 * 60 * 1000);

});