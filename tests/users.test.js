
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import app from "../server.js";
import pool from "../db.js";


before(async () => {

    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(150) UNIQUE NOT NULL
        )
    `);

});


test("POST /users should create and store a user", async () => {

    const email = `test${Date.now()}@example.com`;

    try {

        
        const response = await request(app)
            .post("/users")
            .send({
                name: "Ali",
                email: email
            });

      
        assert.equal(response.status, 201);

       
        assert.equal(response.body.name, "Ali");
        assert.equal(response.body.email, email);

        
        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        assert.equal(result.rows.length, 1);
        assert.equal(result.rows[0].name, "Ali");

        console.log("User successfully created and stored!");

    } finally {

        
        await pool.query(
            "DELETE FROM users WHERE email = $1",
            [email]
        );

    }

});

after(async () => {
    await pool.end();
});
