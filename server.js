
import express from "express";
import pool from "./db.js";

const app = express();

app.use(express.json());

// Register a new user
app.post("/users", async (req, res) => {

    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const result = await pool.query(
            "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
            [name, email]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {

        if (error.code === "23505") {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        console.error(error);

        res.status(500).json({
            message: "Server error"
        });
    }
});

export default app;
