// Backend server for Thrift Happens online shop
// Imports
import express, {type Express} from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";
import ClothesItem from "./Models/clothesItem.ts";
import User from "./Models/user.ts";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { authenticateUser, requireAdmin } from "./Middleware/authMiddleware.ts";

// Constant Variables
const port: number = 3000;
const server: Express = express();
const {MONGODB_URI, JWT_SECRET } = process.env;

// Middleware
server.use(express.urlencoded({extended: true }));
server.use(express.json());
server.use(cors());

// Connection
if (!MONGODB_URI || !JWT_SECRET) {
    throw new Error("MongoDB URI OR Jwt Secret is missing or null");
}

mongoose.connect(MONGODB_URI).then(() => {
    server.listen(port, () => {
        console.log(`Connected to DB \nServer is running on port: ${port}`)
    });
}).catch((error) => {console.log(error)});

// Routes
// Root Route
server.get("/", (request, response) => {
    response.send("Server is live");
});

// GET data api route
server.get("/data", async (request, response) => {
    try  {
        const data = await ClothesItem.find();
        response.status(201).send(data);
    } catch(error) {
        console.log(error)
        response.status(500).send(error)
    }
});

// POST Route to add a clothing item to the database
server.post("/data", authenticateUser, requireAdmin, async (request, response) => {
    const {id, name, image, fit, category, size, color, description, price, quantity, itemQuantity} = request.body;
    const newArticle = new ClothesItem({id, name, image, fit, category, size, color, description, price, quantity, itemQuantity});
    try {
        await newArticle.save();
        response.status(200).send({message: `The new item with id ${id} has been added successfully.`})
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
})

// PATCH Route to update a clothing article
server.patch("/data/:id", authenticateUser, requireAdmin, async (request, response) => {
    const id = Number(request.params.id);
    const clothesArticle = request.body;
    try {
        await ClothesItem.findOneAndUpdate({id: id}, {...clothesArticle});
        response.status(201).send(`Item with ID ${id} has been updated.`);
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
});

// DELETE Route to remove an item from DB
server.delete("/data/:id", authenticateUser, requireAdmin, async (request, response) => {
    const id = Number(request.params.id); // Parse because params will always convert to a string
    try {
        await ClothesItem.findOneAndDelete({id: id});
        response.status(200).send({message:`Item with ID ${id} deleted successfully`});
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
});

// POST Register route to create new users
server.post("/register", async (request, response) => {
    const { username, password } = request.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({username, password: hashedPassword, role: "customer"});
        await newUser.save();
        response.status(200).send({message: `User ${username} has been created`});
    } catch (error) {
        if (error instanceof mongoose.mongo.MongoServerError && error.code === 11000) {
            return response.status(409).send({message: "Username already exists."});
        }
    }
})

// POST Login Route
server.post("/login", async (request, response) => {
    const { username, password } = request.body;
    try {
        // Check if user exists on DB
        const loginUser = await User.findOne({username});
        if (!loginUser) {
            return response.status(400).send({message: "Incorrect username or password"});
        }
        // Check if passwords match only if user exists
        const matchPassword = await bcrypt.compare(password, loginUser.password);
        if (!matchPassword) {
            return response.status(400).send({message: "Incorrect username or password"});
        }
        // User is authenticated, create a unique JWT Token to confirm the authenticity
        const jwtToken = jwt.sign({id: loginUser._id, username, role: loginUser.role}, JWT_SECRET, {expiresIn: "1h"});
        return response.status(200).send({message: "User is authenticated", token: jwtToken});
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
})