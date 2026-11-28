require("dotenv").config()
const express = require("express")
const cors = require("cors")
const mysql = require("mysql2/promise")
const os = require("os")

const app = express()
app.use(cors())
app.use(express.json())

// Helper function to create MySQL connection using .env variables
async function getConnection() {
    return await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    })
}

app.get("/", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Hello, World!"
    })
})

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "success",
        timestamp: new Date().toISOString(),
        hostname: os.hostname(),
        platform: os.platform(),
        memoryUsage: process.memoryUsage(),
        nodeVersion: process.version
    })
})

// Get all students
app.get("/api/students", async (req, res) => {
    try {
        const con = await getConnection()
        const [rows] = await con.execute("SELECT * FROM students ORDER BY id DESC")
        await con.end()

        res.status(200).json({
            status: "success",
            hostname: os.hostname(),
            result: rows
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            status: "error",
            message: `${err.name}: ${err.message}`
        })
    }
})

// Add a new student
app.post("/api/students", async (req, res) => {
    const { name, course } = req.body
    if (!name || !course) {
        return res.status(400).json({
            status: "error",
            message: "Name and course are required"
        })
    }

    try {
        const con = await getConnection()
        const [result] = await con.execute(
            "INSERT INTO students (name, course) VALUES (?, ?)",
            [name, course]
        )
        await con.end()

        res.status(201).json({
            status: "success",
            result: { id: result.insertId, name, course }
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            status: "error",
            message: `${err.name}: ${err.message}`
        })
    }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, "0.0.0.0", () => {
    console.log(`express server ready at port ${PORT}.`)
})

