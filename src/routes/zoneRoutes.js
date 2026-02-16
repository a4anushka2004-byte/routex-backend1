import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware.js';
import {
    createZone,
    getZones,
    getZoneById,
    updateZone,
    deleteZone
} from '../controllers/zoneController.js';

const router = express.Router();

router.route('/')
    .get(protect, getZones)
    .post(protect, authorize('admin'), createZone);

router.route('/:id')
    .get(protect, getZoneById)
    .put(protect, authorize('admin'), updateZone)
    .delete(protect, authorize('admin'), deleteZone);

export default router;
