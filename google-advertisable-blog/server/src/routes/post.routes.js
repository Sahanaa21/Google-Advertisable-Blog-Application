import { Router } from 'express';
import { body, param, query } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import { createPost, listPosts, getPostById, updatePost, deletePost, likePost, unlikePost } from '../controllers/postController.js';

const router = Router();

router.get(
  '/',
  [query('page').optional().isInt({ min: 1 }), query('limit').optional().isInt({ min: 1, max: 50 })],
  listPosts
);

router.get('/:id', [param('id').isMongoId()], getPostById);

router.post(
  '/',
  authenticate,
  [body('title').isLength({ min: 3 }), body('content').isLength({ min: 1 }), body('tags').optional().isArray()],
  createPost
);

router.put('/:id', authenticate, [param('id').isMongoId()], updatePost);

router.delete('/:id', authenticate, [param('id').isMongoId()], deletePost);

router.post('/:id/like', authenticate, [param('id').isMongoId()], likePost);
router.post('/:id/unlike', authenticate, [param('id').isMongoId()], unlikePost);

export default router;