import "dotenv/config";
import express from "express";
import errorHandler from "./middlewares/errorHandler.js";
import authorsRoutes from "./routes/authorsRoutes.js";
import postsRoutes from "./routes/postsRoutes.js";
import commentsRoutes from "./routes/commentsRoutes.js";


const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use("/comments", commentsRoutes);
app.use("/posts", postsRoutes);
app.use("/authors",authorsRoutes);

// Middleware de prueba
function middleware(req,res,next) {
    console.log("Solicitud recibida:", req.method, req.url);
    next();
}

// Ruta de comprobacion
app.get("/health",middleware,(req,res) => {
    res.status(200).json({
        status:"ok",
        uptame:process.uptime(),
    })
});

// Middaleware global de errores
app.use(errorHandler);


export default app;
