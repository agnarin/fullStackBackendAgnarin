import express from "express";
import cors from "cors";
import devRoutes from './routes/devRoutes';
import userRoutes from './routes/userRoutes';
import nodeRoutes from './routes/nodeRoutes';
import quoteRoutes  from "./routes/quoteRoutes";

const app = express();
app.use(cors());
app.use(express.json());

app.use(devRoutes);
app.use(userRoutes);
app.use(nodeRoutes);
app.use(quoteRoutes);

export default app;