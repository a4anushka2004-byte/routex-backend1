import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware.js';
import {
    getTransactions,
    getMyTransactions,
    createTransaction
} from '../controllers/transactionController.js';

const router = express.Router();

router.route('/')
    .get(protect, authorize('admin'), getTransactions)
    .post(protect, authorize('admin'), createTransaction);

router.route('/my')
    .get(protect, getMyTransactions);

export default router;
