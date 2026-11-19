// Backend server for Thrift Happens online shop
// Imports
import express, {type Express} from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";
import ClothesItem from "./Models/clothesItem.ts";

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

server.patch("/data/:id", async (request, response) => {

});

server.delete("/data/:id", async (request, response) => {

});