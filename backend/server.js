import express from "express";
import cors from "cors";
import { connectDB } from './config/db.js';
import foodRouter from './routes/foodRoute.js';
import userRouter from './routes/userRoute.js'; // ✅ YEH LINE ADD KARO

const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());

connectDB();

// ✅ Yeh dono sahi order me hone chahiye
app.use("/api/food", foodRouter);
app.use("/api/user", userRouter); // ✅ YEH LINE ADD KARO

app.use("/images", express.static('uploads'));

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(port, () => {
  console.log(`Server Started on http://localhost:${port}`);
});
