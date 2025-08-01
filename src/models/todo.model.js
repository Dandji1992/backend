import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema(
  {
    task: {
      type: String,
      required: true, //  Bonne pratique : une tâche doit avoir un nom
      trim: true      //  Supprime les espaces inutiles
    },
    done: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // Ajoute createdAt et updatedAt automatiquement
  }
);

export const Todo = mongoose.model("Todo", TodoSchema);
