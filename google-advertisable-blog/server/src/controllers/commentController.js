import { validationResult } from 'express-validator';
import { Comment } from '../models/Comment.js';
import { BlogPost } from '../models/BlogPost.js';

export async function addComment(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { postId, content } = req.body;
  const post = await BlogPost.findById(postId);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  if (post.status !== 'approved' || post.visibility !== 'public') {
    return res.status(403).json({ message: 'Cannot comment on this post' });
  }
  const comment = await Comment.create({ post: postId, author: req.user.id, content });
  return res.status(201).json({ comment });
}

export async function editComment(req, res) {
  const { id } = req.params;
  const { content } = req.body;
  const comment = await Comment.findById(id);
  if (!comment) return res.status(404).json({ message: 'Comment not found' });
  const isAuthor = String(comment.author) === req.user.id;
  if (!isAuthor && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  if (content !== undefined) comment.content = content;
  await comment.save();
  return res.json({ comment });
}

export async function deleteComment(req, res) {
  const { id } = req.params;
  const comment = await Comment.findById(id);
  if (!comment) return res.status(404).json({ message: 'Comment not found' });
  const isAuthor = String(comment.author) === req.user.id;
  if (!isAuthor && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  await comment.deleteOne();
  return res.json({ message: 'Deleted' });
}

export async function listCommentsForPost(req, res) {
  const { postId } = req.params;
  const comments = await Comment.find({ post: postId }).sort({ createdAt: -1 }).populate('author', 'name');
  return res.json({ items: comments });
}