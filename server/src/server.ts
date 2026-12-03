import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { clerkMiddleware } from "@clerk/express";
import { ok } from "./utils/envelope.js";
import { connToDB } from "./config/db.js";
import { authRouter } from "./routes/auth/auth.routes.js";
import { notFound } from "./middlewares/notFound.js";
import { errorHandler } from "./middlewares/errorhandler.js";

async function main() {
    await connToDB();
    const app = express();

    app.use(cors({ origin: "http://localhost:3000", credentials: true }));
    app.use(express.json());
    app.use(morgan("dev"));
    app.use(clerkMiddleware());

    app.get("/health", (_req, res) => {
        res.status(200).json(
            ok({ message: "Server is healthy/in running state" }),
        );
    });

    //routes
    app.use("/auth", authRouter);

    app.use(notFound);
    app.use(errorHandler);

    const port = Number(process.env.PORT || 3000);

    app.listen(port, () => {
        console.log(`Server is now listening to port ${port}`);
    });
}

main().catch((err) => {
    console.error("failed to start", err);
    process.exit(1);
});
