import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { userModel } from '../models/userModel.js';

const createToken = (user) => {
  const secret = process.env.JWT_SECRET || process.env.SECRET_KEY;
  if (!secret) throw new Error('Falta configurar la clave privada del token.');

  return jwt.sign(
    { id: user._id, name: user.name, email: user.email },
    secret,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
  );
};

const mongoIsConnected = () => mongoose.connection.readyState === 1;

export const getUsers = async (req, res) => {
  try {
    const users = await userModel.find().sort({ createdAt: -1 });
    res.json({ status: 'ok', data: users });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error consultando usuarios' });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id);
    if (!user) return res.status(404).json({ status: 'error', message: 'Usuario no encontrado' });
    res.json({ status: 'ok', data: user });
  } catch (error) {
    res.status(400).json({ status: 'error', message: 'Id de usuario inválido' });
  }
};

export const register = async (req, res) => {
  try {
    if (!mongoIsConnected()) {
      return res.status(503).json({
        status: 'error',
        message: 'El servicio no está disponible en este momento. Inténtalo nuevamente más tarde.',
      });
    }

    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ status: 'error', message: 'Completa nombre, email y contraseña para crear tu cuenta.' });
    }

    const userExists = await userModel.findOne({ email });
    if (userExists) return res.status(409).json({ status: 'error', message: 'Ese email ya está registrado. Prueba iniciar sesión.' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const createdUser = await userModel.create({ name, email, password: hashedPassword });
    const user = { _id: createdUser._id, name: createdUser.name, email: createdUser.email };
    const token = createToken(createdUser);

    res.status(201).json({ status: 'ok', data: { user, token } });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'No pudimos crear la cuenta en este momento.' });
  }
};

export const login = async (req, res) => {
  try {
    if (!mongoIsConnected()) {
      return res.status(503).json({
        status: 'error',
        message: 'El servicio no está disponible en este momento. Inténtalo nuevamente más tarde.',
      });
    }

    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ status: 'error', message: 'Completa email y contraseña para iniciar sesión.' });
    }

    const user = await userModel.findOne({ email });
    if (!user) return res.status(401).json({ status: 'error', message: 'El email o la contraseña no coinciden.' });

    const passwordIsValid = await bcrypt.compare(password, user.password);
    if (!passwordIsValid) return res.status(401).json({ status: 'error', message: 'El email o la contraseña no coinciden.' });

    const token = createToken(user);
    res.json({
      status: 'ok',
      data: {
        user: { _id: user._id, name: user.name, email: user.email },
        token,
      },
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'No pudimos iniciar sesión en este momento.' });
  }
};

export const updateUserById = async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await userModel.findByIdAndUpdate(req.params.id, { name, email }, { new: true, runValidators: true });
    if (!user) return res.status(404).json({ status: 'error', message: 'Usuario no encontrado' });
    res.json({ status: 'ok', data: user });
  } catch (error) {
    res.status(400).json({ status: 'error', message: 'No se pudo actualizar el usuario' });
  }
};
