import { Router } from 'express';
import { body, param } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import { addComment, editComment, deleteComment, listCommentsForPost } from '../controllers/commentController.js';

const router = Router();

router.get('/post/:postId', [param('postId').isMongoId()], listCommentsForPost);

router.post('/', authenticate, [body('postId').isMongoId(), body('content').isLength({ min: 1 })], addComment);

router.put('/:id', authenticate, [param('id').isMongoId()], editComment);

router.delete('/:id', authenticate, [param('id').isMongoId()], deleteComment);

export default router;