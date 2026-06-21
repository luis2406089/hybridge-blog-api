const express = require('express');
const router = express.Router();
const db = require('../models');

// CREATE - Crear un autor
router.post('/', async (req, res) => {
  const { name } = req.body;
  const author = await db.Author.create({ name });
  res.status(201).json(author);
});

// READ - Listar todos los autores
router.get('/', async (req, res) => {
  const authors = await db.Author.findAll();
  res.json(authors);
});

// READ - Obtener un autor por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const author = await db.Author.findByPk(id);
  if (!author) {
    return res.status(404).json({ error: 'Autor no encontrado' });
  }
  res.json(author);
});

// UPDATE - Actualizar un autor por ID
router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  const author = await db.Author.findByPk(id);
  if (!author) {
    return res.status(404).json({ error: 'Autor no encontrado' });
  }
  author.name = name;
  await author.save();
  res.json(author);
});

// DELETE - Eliminar un autor por ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const author = await db.Author.findByPk(id);
  if (!author) {
    return res.status(404).json({ error: 'Autor no encontrado' });
  }
  await author.destroy();
  res.json({ message: 'Autor eliminado correctamente' });
});

module.exports = router;