const express = require('express');
const router = express.Router();
const db = require('../models');

// CREATE - Crear una publicación
router.post('/', async (req, res) => {
  const { title, content, authorId } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'Título y contenido son requeridos' });
  }
  const post = await db.Post.create({ title, content, authorId });
  res.status(201).json(post);
});

// READ - Listar todas las publicaciones
router.get('/', async (req, res) => {
  const posts = await db.Post.findAll();
  res.json(posts);
});

// READ - Obtener una publicación por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const post = await db.Post.findByPk(id);
  if (!post) {
    return res.status(404).json({ error: 'Publicación no encontrada' });
  }
  res.json(post);
});

// UPDATE - Actualizar una publicación por ID
router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  const post = await db.Post.findByPk(id);
  if (!post) {
    return res.status(404).json({ error: 'Publicación no encontrada' });
  }
  if (title) post.title = title;
  if (content) post.content = content;
  await post.save();
  res.json(post);
});

// DELETE - Eliminar una publicación por ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const post = await db.Post.findByPk(id);
  if (!post) {
    return res.status(404).json({ error: 'Publicación no encontrada' });
  }
  await post.destroy();
  res.json({ message: 'Publicación eliminada correctamente' });
});

module.exports = router;