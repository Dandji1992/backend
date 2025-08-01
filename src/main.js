import express from "express";
import cors from "cors";
import "./config/data.js";
import { config } from "dotenv";
config();
import todoRouter from "./routes/todo.route.js";
import authRouter from "./routes/auth.route.js";
import profileRouter from "./routes/profile.route.js";

const app = express();

// Middleware 
app.use(cors());
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/todo',todoRouter)
app.use('/api/auth',authRouter)
app.use('/api/profile',profileRouter)


app.listen(process.env.SERVER_PORT, (error) => {
  if (error) return console.log(`Erreur: ${error}`);
  console.log(` Serveur démarré sur le port ${process.env.SERVER_PORT}`);
});
