import express from 'express';
import { connect } from 'mongoose';
import { connectDB } from './src/config/db.js';
import dotenv from 'dotenv';
import { authRouter } from './src/routers/authRouter.js';
import cors from "cors";


dotenv.config();
const app = express();

app.use(cors({
  origin: "http://localhost:5173",  // frontend URL
  credentials: true,                // allow cookies, authorization headers, etc.
}));

app.use(express.json());
app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.use("/api/auth", authRouter);


const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to DB", err);
  });