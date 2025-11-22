import express from 'express';
import * as analytics from '../controllers/analytics.controller.js';

const router = express.Router();

router.get('/shoes', analytics.getShoes);
router.get('/summary', analytics.getSummary);
router.get('/table', analytics.getTable);
router.get('/line', analytics.getLine);

export default router;
