import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { ok } from "./utils/envelope.js";
import { connToDB } from "./config/db.js";

async function main() {
    await connToDB();
    const app = express();

    app.use(cors({ origin: "http://localhost:3000", credentials: true }));
    app.use(express.json());
    app.use(morgan("dev"));

    app.get("/health", (_req, res) => {
        res.status(200).json(
            ok({ message: "Server is healthy/in running state" }),
        );
    });

    //routes

    const port = Number(process.env.PORT || 3000);

    app.listen(port, () => {
        console.log(`Server is now listening to port ${port}`);
    });
}

main().catch((err) => {
    console.error("failed to start", err);
    process.exit(1);
});
