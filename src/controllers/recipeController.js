import mongoose from 'mongoose';
import { recipeModel } from '../models/recipeModel.js';
import { seedRecipes } from '../data/seedRecipes.js';

const mongoIsConnected = () => mongoose.connection.readyState === 1;

export const getRecipes = async (req, res) => {
  try {
    if (!mongoIsConnected()) {
      return res.json({ status: 'ok', data: seedRecipes });
    }

    const recipes = await recipeModel.find().sort({ createdAt: -1 });
    res.json({ status: 'ok', data: recipes.length ? recipes : seedRecipes });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'No pudimos cargar la información en este momento.',
    });
  }
};

export const getRecipeById = async (req, res) => {
  try {
    if (!mongoIsConnected()) {
      const recipe = seedRecipes.find((item) => item._id === req.params.id);
      if (!recipe) return res.status(404).json({ status: 'error', message: 'No encontramos la información solicitada.' });
      return res.json({ status: 'ok', data: recipe });
    }

    const recipe = await recipeModel.findById(req.params.id);
    if (!recipe) return res.status(404).json({ status: 'error', message: 'No encontramos la información solicitada.' });
    res.json({ status: 'ok', data: recipe });
  } catch (error) {
    const recipe = seedRecipes.find((item) => item._id === req.params.id);
    if (recipe) return res.json({ status: 'ok', data: recipe });

    res.status(400).json({ status: 'error', message: 'La solicitud no es válida.' });
  }
};

export const saveRecipe = async (req, res) => {
  try {
    if (!mongoIsConnected()) {
      return res.status(503).json({
        status: 'error',
        message: 'El servicio no está disponible en este momento. Inténtalo nuevamente más tarde.',
      });
    }

    const { title, description, category, restrictions, ingredients, preparation, image, preparationTime } = req.body;

    const recipe = await recipeModel.create({
      title,
      description,
      category,
      restrictions,
      ingredients,
      preparation,
      image,
      preparationTime,
    });

    res.status(201).json({ status: 'ok', data: recipe, message: 'Información guardada correctamente.' });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: 'No pudimos guardar la información. Revisa los datos ingresados.',
    });
  }
};
