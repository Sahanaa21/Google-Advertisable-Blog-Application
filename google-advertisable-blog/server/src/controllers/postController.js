import { validationResult } from 'express-validator';
import mongoose from 'mongoose';
import { BlogPost } from '../models/BlogPost.js';

export async function createPost(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { title, content, tags, visibility } = req.body;
  const post = await BlogPost.create({
    title,
    content,
    tags: Array.isArray(tags) ? tags : [],
    visibility: visibility || 'public',
    author: req.user.id,
    status: 'pending',
  });
  return res.status(201).json({ post });
}

export async function listPosts(req, res) {
  const { page = 1, limit = 10, q = '', tags = '', sort = 'desc', visibility, author } = req.query;
  const numericLimit = Math.min(Number(limit) || 10, 50);
  const numericPage = Math.max(Number(page) || 1, 1);
  const query = {};

  if (q) {
    query.$or = [
      { title: { $regex: q, $options: 'i' } },
      { content: { $regex: q, $options: 'i' } },
      { tags: { $regex: q, $options: 'i' } },
    ];
  }
  if (tags) {
    const arr = tags.split(',').map((t) => t.trim()).filter(Boolean);
    if (arr.length) query.tags = { $in: arr };
  }
  if (visibility) query.visibility = visibility;
  if (author && mongoose.Types.ObjectId.isValid(author)) query.author = author;

  // Only show approved + visible posts to non-admins; authors see their own
  if (!req.user || req.user.role !== 'admin') {
    query.status = 'approved';
    query.visibility = query.visibility || 'public';
  }

  const sortBy = sort === 'asc' ? 1 : -1;
  const [items, total] = await Promise.all([
    BlogPost.find(query)
      .sort({ createdAt: sortBy })
      .skip((numericPage - 1) * numericLimit)
      .limit(numericLimit)
      .populate('author', 'name'),
    BlogPost.countDocuments(query),
  ]);

  return res.json({ items, total, page: numericPage, pages: Math.ceil(total / numericLimit) });
}

export async function getPostById(req, res) {
  const { id } = req.params;
  const post = await BlogPost.findById(id).populate('author', 'name');
  if (!post) return res.status(404).json({ message: 'Post not found' });
  if (post.status !== 'approved' || post.visibility !== 'public') {
    const isAuthor = req.user && String(post.author._id) === req.user.id;
    const isAdmin = req.user && req.user.role === 'admin';
    if (!isAuthor && !isAdmin) return res.status(403).json({ message: 'Forbidden' });
  }
  return res.json({ post });
}

export async function updatePost(req, res) {
  const { id } = req.params;
  const post = await BlogPost.findById(id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const isAuthor = req.user && String(post.author) === req.user.id;
  const isAdmin = req.user && req.user.role === 'admin';
  if (!isAuthor && !isAdmin) return res.status(403).json({ message: 'Forbidden' });

  const { title, content, tags, visibility } = req.body;
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;
  if (tags !== undefined) post.tags = Array.isArray(tags) ? tags : [];
  if (visibility !== undefined) post.visibility = visibility;

  // Changing content resets approval
  if (!isAdmin) post.status = 'pending';

  await post.save();
  return res.json({ post });
}

export async function deletePost(req, res) {
  const { id } = req.params;
  const post = await BlogPost.findById(id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const isAuthor = req.user && String(post.author) === req.user.id;
  const isAdmin = req.user && req.user.role === 'admin';
  if (!isAuthor && !isAdmin) return res.status(403).json({ message: 'Forbidden' });
  await post.deleteOne();
  return res.json({ message: 'Deleted' });
}

export async function likePost(req, res) {
  const { id } = req.params;
  const post = await BlogPost.findById(id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const userId = req.user.id;
  const already = post.likes.some((u) => String(u) === userId);
  if (already) return res.status(400).json({ message: 'Already liked' });
  post.likes.push(userId);
  await post.save();
  return res.json({ likes: post.likes.length });
}

export async function unlikePost(req, res) {
  const { id } = req.params;
  const post = await BlogPost.findById(id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const userId = req.user.id;
  post.likes = post.likes.filter((u) => String(u) !== userId);
  await post.save();
  return res.json({ likes: post.likes.length });
}