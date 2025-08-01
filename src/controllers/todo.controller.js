import { Todo } from "../models/todo.model.js";

// Ajouter une tâche
export const addTodo = (req, res) => {
  const { task } = req.body;
  Todo.create({ task })
    .then(result => res.status(201).json(result))
    .catch(error => res.status(500).json({ error: error.message }));
};

// Obtenir toutes les tâches
export const getTodos = (req, res) => {
  Todo.find()
    .then(result => res.json(result))
    .catch(error => res.status(500).json({ error: error.message }));
};

// Marquer une tâche comme terminée
export const updateTodo = (req, res) => {
  const { id } = req.params;
  Todo.findByIdAndUpdate(id, { done: true }, { new: true })
    .then(result => res.json(result))
    .catch(error => res.status(500).json({ error: error.message }));
};

// Supprimer une tâche
export const deleteTodo = (req, res) => {
  const { id } = req.params;
  Todo.findByIdAndDelete(id)
    .then(result => res.json(result))
    .catch(error => res.status(500).json({ error: error.message }));
};
 
