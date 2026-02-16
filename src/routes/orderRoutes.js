import express from 'express';
import { getOrders, acceptOrder, completeOrder, createOrder } from '../controllers/orderController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(protect, getOrders)
    .post(protect, authorize('admin'), createOrder);

router.put('/:id/accept', protect, authorize('partner'), acceptOrder);
router.put('/:id/complete', protect, authorize('partner'), completeOrder);

export default router;
