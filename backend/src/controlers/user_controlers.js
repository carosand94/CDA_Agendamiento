import User from '../Models/user_models.js';

export const getUsers = (req, res) => {
  res.json(User.getAll());
};

export const createUser = (req, res) => {
  const { name, email } = req.body;

  // VALIDACIONES
  if (!name || !email) {
    return res.status(400).json({ message: 'Campos obligatorios' });
  }

  if (!/^[a-zA-Z\s]+$/.test(name)) {
    return res.status(400).json({ message: 'El nombre solo debe contener letras' });
  }

  if (name.length < 3 || name.length > 50) {
    return res.status(400).json({ message: 'Nombre inválido (3-50 caracteres)' });
  }

  const user = User.create({ name, email });
  res.status(201).json(user);
};