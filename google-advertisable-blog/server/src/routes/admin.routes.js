import { Router } from 'express';
import { body, param } from 'express-validator';
import { authenticate, requireRole } from '../middleware/auth.js';
import { approvePost, rejectPost, toggleVisibility } from '../controllers/adminController.js';

const router = Router();

router.post('/:id/approve', authenticate, requireRole('admin'), [param('id').isMongoId()], approvePost);
router.post('/:id/reject', authenticate, requireRole('admin'), [param('id').isMongoId()], rejectPost);
router.post('/:id/visibility', authenticate, requireRole('admin'), [param('id').isMongoId(), body('visibility').isIn(['public', 'private', 'unlisted'])], toggleVisibility);

export default router;