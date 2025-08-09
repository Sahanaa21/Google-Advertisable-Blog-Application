import { BlogPost } from '../models/BlogPost.js';

export async function approvePost(req, res) {
  const { id } = req.params;
  const post = await BlogPost.findById(id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  post.status = 'approved';
  await post.save();
  return res.json({ post });
}

export async function rejectPost(req, res) {
  const { id } = req.params;
  const post = await BlogPost.findById(id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  post.status = 'rejected';
  await post.save();
  return res.json({ post });
}

export async function toggleVisibility(req, res) {
  const { id } = req.params;
  const { visibility } = req.body; // expected 'public' | 'private' | 'unlisted'
  const post = await BlogPost.findById(id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  if (visibility) post.visibility = visibility;
  await post.save();
  return res.json({ post });
}