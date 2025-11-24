import express from "express";
import userRoutes from "./routes/user.routes.js";
import productRoutes from "./routes/products.routes.js";

const app = express();
const PORT = 8001;

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
