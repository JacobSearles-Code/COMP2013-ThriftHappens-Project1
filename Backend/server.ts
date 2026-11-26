// Backend server for Thrift Happens online shop
// Imports
import express, {type Express} from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";
import ClothesItem from "./Models/clothesItem.ts";
import clothesItem from "./Models/clothesItem.ts";

// Constant Variables
const port: number = 3000;
const server: Express = express();
const {MONGODB_URI} = process.env;

// Middleware
server.use(express.urlencoded({extended: true }));
server.use(express.json());
server.use(cors());

// Connection
if (!MONGODB_URI) {
    throw new Error("MongoDB URI is missing or null");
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
server.post("/data", async (request, response) => {
    const {id, name, image, fit, category, size, color, description, price, quantity, itemQuantity} = request.body;
    const newArticle = new clothesItem({id, name, image, fit, category, size, color, description, price, quantity, itemQuantity});
    try {
        await newArticle.save();
        response.status(200).send({message: `The new item with id ${id} has been added successfully.`})
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
})

// PATCH Route to update a clothing article
server.patch("/data/:id", async (request, response) => {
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
server.delete("/data/:id", async (request, response) => {
    const id = Number(request.params.id); // Parse because params will always convert to a string
    try {
        await ClothesItem.findOneAndDelete({id: id});
        response.status(200).send({message:`Item with ID ${id} deleted successfully`});
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
});