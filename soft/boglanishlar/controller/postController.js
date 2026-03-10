const { Post } = require('../models/relations');

const createPost = async (req, res) => {
    try {
        const post = await Post.create(req.body);
        res.status(201).json(post);
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const getAllPosts = async (req, res) => {
    try {
        const posts = await Post.findAll();
        res.status(200).json(posts);
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const getPostById = async (req, res) => {
    try {
        const post = await User.findByPk(req.params.id);
        if (!post) return res.status(404).json({ message: 'Post not found' });
        res.status(200).json(post);
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const updatePost = async (req, res) => {
    try {
        const post = await Post.findByPk(req.params.id);
        if (!post) return res.status(404).json({ message: 'Post not found' });
        await post.update(req.body);
        res.status(200).json(post);
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const deletePost = async (req, res) => {
    try {
        const post = await Post.findByPk(req.params.id);
        if (!post) return res.status(404).json({ message: 'Post not found' });
        await post.destroy();
        res.status(200).json({ message: 'Post deleted' });
    } catch (err) {
        res.status(500).json(err.message);
    }
};

module.exports = { createPost, getAllPosts, getPostById, updatePost, deletePost };