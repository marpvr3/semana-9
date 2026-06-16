import { getToken } from './session.js';

const jsonHeaders = { 'Content-Type': 'application/json' };

const readJson = async (response) => {
  const data = await response.json().catch(() => null);

  if (!data) {
    return {
      status: 'error',
      message: 'No pudimos leer la respuesta del servidor.',
    };
  }

  return data;
};

export const getRecipes = () => {
  return fetch('/api/recipes').then(readJson);
};

export const getRecipeById = (id) => {
  return fetch(`/api/recipes/${id}`).then(readJson);
};

export const registerUser = (user) => {
  return fetch('/api/users/register', {
    method: 'POST',
    body: JSON.stringify(user),
    headers: jsonHeaders,
  }).then(readJson);
};

export const loginUser = (user) => {
  return fetch('/api/users/login', {
    method: 'POST',
    body: JSON.stringify(user),
    headers: jsonHeaders,
  }).then(readJson);
};

export const createRecipe = (recipe) => {
  return fetch('/api/recipes', {
    method: 'POST',
    body: JSON.stringify(recipe),
    headers: {
      ...jsonHeaders,
      Authorization: `Bearer ${getToken()}`,
    },
  }).then(readJson);
};
