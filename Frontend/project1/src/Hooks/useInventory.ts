import type {ClothingProduct} from "../Data/data.ts";
import {type ChangeEvent, type SubmitEvent, useState} from "react";
import getAuthHeader from "../Utils/getAuthHeaders.ts";
import axios from "axios";
import useProducts from "./useProducts.ts";

export default function useInventory() {
    const {productInfo, getProductsFromDB} = useProducts();
    const [showForm, setShowForm] = useState<boolean>(false)
    const [responseMessage, setResponseMessage] = useState<string>("");
    const [clothesArticle, setClothesArticle] = useState<ClothingProduct>({
        id: -1,
        name: "",
        image: "",
        fit: "men",
        category: "t-shirt",
        color: "",
        description: "",
        size: "M",
        price: 0,
        quantity: 0,
        itemQuantity: 0
    });

// Function to handle state change when typing in an input
    function handleOnChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const {name, value} = e.target;
        const numericFields = ["id", "price", "quantity", "itemQuantity"];

        setClothesArticle((prevArticle) => ({
            ...prevArticle,
            [name]: numericFields.includes(name) ? Number(value) : value,

        }))
    }

// Function to handle adding items to the Database
    async function handleOnSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (clothesArticle.id === -1) {
            try {
                await axios.post("http://localhost:3000/data",
                    {
                        ...clothesArticle, id: parseInt((Math.random() * 10000 + 50).toFixed(0))
                    }, getAuthHeader()).then((response) => setResponseMessage(response.data.message));
                await getProductsFromDB();
                setClothesArticle({
                    id: -1,
                    name: "",
                    image: "",
                    fit: "men",
                    category: "t-shirt",
                    color: "",
                    description: "",
                    size: "M",
                    price: 0,
                    quantity: 0,
                    itemQuantity: 0
                })
            } catch (error) {
                console.log(error);
            }
        } else {
            try {
                await axios.patch(`http://localhost:3000/data/${clothesArticle.id}`, clothesArticle, getAuthHeader())
                    .then((response) => setResponseMessage(response.data.message))
                    .then(() => getProductsFromDB());
                setClothesArticle({
                    id: -1,
                    name: "",
                    image: "",
                    fit: "men",
                    category: "t-shirt",
                    color: "",
                    description: "",
                    size: "M",
                    price: 0,
                    quantity: 0,
                    itemQuantity: 0
                });
            } catch (error) {
                console.log(error);
            }
        }
    }

// Function to handle deleting items from the Database based off ID's
    const handleOnDeleteFromDB = async (id: number) => {
        try {
            await axios.delete(`http://localhost:3000/data/${id}`, getAuthHeader())
                .then((response) => setResponseMessage(response.data.message))
                .then(() => getProductsFromDB());
        } catch (error) {
            console.log(error);
        }
    }

// Function to handle setting an item up for editing
    const handleOnEdit = (id: number) => {
        if (!showForm) {
            setShowForm(true)
        }
        const itemToEdit: ClothingProduct = productInfo.find((item) => item.id === id);
        if (!itemToEdit) {
            throw new Error(`Item with ID ${id} not found!`)
        }
        ;
        setClothesArticle({...itemToEdit});
    }

    return {
        productInfo, clothesArticle, responseMessage, getProductsFromDB,
        handleOnChange, handleOnSubmit,
        handleOnDeleteFromDB, handleOnEdit, showForm, setShowForm
    };
}