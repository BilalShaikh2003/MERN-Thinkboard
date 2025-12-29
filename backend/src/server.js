import dotenv from 'dotenv';
dotenv.config(); 

import express from 'express';
import notesRoute from "../src/routes/notesRoutes.js";
import { connect } from 'mongoose';
import { connectDB } from './config/db.js';
import { ratelimit } from './config/upstash.js';
import ratelimiter from './middleware/rateLimiter.js';
import cors from 'cors';

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
}));

app.use(express.json());


app.use(ratelimiter);

console.log("Mongo URL:", process.env.MONGO_URL);


connectDB().then(()=>{

app.use("/api/notes", notesRoute);

const port = process.env.PORT || 3000;


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
})
.catch((error) => {
  console.error('Failed to connect to the database:', error);
});
