import CheckoutContainer from "./CheckoutContainer.tsx";
import NavBar from "./NavBar.tsx";
import ItemsContainer from "./ItemsContainer.tsx";
import type {ClothingCategory, ClothingProduct, ClothingSize, Fit} from "../Data/data.ts";
import {useEffect, useState, type SubmitEvent, type ChangeEvent} from "react";
import axios from "axios";
import FormComponent from "./FormComponent.tsx";

// Interface that outlines all data types for the data.ts import
export interface ClothesInfo {
    id: number;
    name: string;
    image: string;
    fit: Fit;
    category: ClothingCategory;
    color: string;
    description: string;
    size: ClothingSize;
    price: number;
    quantity: number;
    itemQuantity: number;
}

// Interface to provide structure as to what's needed to display in the shopping cart
export interface CartItems {
    id: number
    name: string;
    itemQuantity: number;
    price: number;
    total: number;
}

// Interface of props passed to the Cart Container (includes functions)
export interface CartContainerProps {
    cartItems: CartItems[];
    total: number;
    toggleIsVisible: () => void;
    isVisible: boolean;
    handleOnDelete: (id: number) => void;
    handleEmptyCart: () => void;
}

// Interface of props passed to the Cart Card (includes functions)
export interface CartCardProps {
    id: number;
    name: string;
    itemQuantity: number;
    price: number;
    handleOnDelete: (id: number) => void;
}

// Interface of props passed to the Item Container (includes functions)
export interface ItemContainerProps {
    data: ClothingProduct[];
    clothesInfo: ClothesInfo[];
    handleQtyChange: (id: number, value: number) => void;
    handleAddtoCart: (cartItem: CartItems) => void;
    handleOnDeleteFromDB: (id: number) => void;
    handleOnEdit: (id:number) => void;
}

// Interface of props passed to the Clothing Card (includes functions)
export interface ClothingCardProps {
    clothesInfo: ClothesInfo;
    handleQtyChange: (value: number) => void;
    handleAddtoCart: (cartItem: CartItems) => void;
    handleOnDeleteFromDB: (id: number) => void;
    handleOnEdit: (id: number) => void;
}

// Interface to pass props to form component
export interface FormComponentProps {
    clothesArticle: ClothingProduct,
    handleOnSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
    handleOnChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
    responseMessage: string;
}

function ThriftHappens() {
    // States
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const [showForm, setShowForm] = useState<boolean>(false)
    const [cartItems, setCartItems] = useState<CartItems[]>([])
    const [total, setTotal] = useState<number>(0);
    const [productInfo, setProductInfo] = useState<ClothesInfo[]>([]);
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

    async function getProductsFromDB() {
        try {
            const { data } = await axios.get("http://localhost:3000/data");
            setProductInfo(data.sort((a: ClothingProduct,b: ClothingProduct) => b.id - a.id));
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        async function getProductsFromDB() {
            try {
                const { data } = await axios.get("http://localhost:3000/data");
                setProductInfo(data.sort((a: ClothingProduct,b: ClothingProduct) => b.id - a.id));
            } catch (error) {
                console.log(error);
            }
        }

        getProductsFromDB();
    }, []);

    // Handles quantity change while ensuring value stays withing range of 0 and stock quantity
    function handleQuantityChange(id: number ,value: number) {
        setProductInfo((prevData) =>
            prevData.map((info) =>
                info.id === id
                ? {...info, itemQuantity: Math.min( info.quantity, Math.max(0, info.itemQuantity + value))}
                : info,
            ),
        );
    }

    // A function that handles adding an item/items to a shopping cart and updating the subtotal
    // Also handles managing stock levels of clothing items
    function handleAddtoCart(cartItem: CartItems) {
        setCartItems((prevList) => {
            let itemExists = false;
            const itemList = prevList.map((entry) => {
                if (entry.id === cartItem.id) {
                    itemExists = true;
                    return {
                        ...entry,
                        itemQuantity: entry.itemQuantity + cartItem.itemQuantity
                    };
                }
                return entry;
            });
            if (itemExists) {
                return itemList;
            }
            return [...itemList, {...cartItem}];
        });

        setTotal(prevState => prevState + (cartItem.itemQuantity * cartItem.price));
        setProductInfo((prevData) =>
            prevData.map((info) =>
                info.id === cartItem.id
                    ? {
                        ...info,
                        quantity: info.quantity - cartItem.itemQuantity,
                        itemQuantity: 0
                    }
                    : info
            )
        );
    }

    // A function I'm using to help with animations and CSS
    // This is called to hide/show the shopping cart tab
    function toggleIsVisible() {
        setIsVisible(!isVisible)
        console.log(isVisible);
    }

    // A function used to delete items from the shopping cart
    // This returns the available stock to the itemCard when an item is removed
    // Will remove all instances of the item, not one by one
    function handleOnDelete(id: number) {
        let deletedQty = 0; // Holds the Qty of items when ID matches
        let deletedCost = 0.00; // Holds cost per unit when ID matches
        for (let i = 0; i < cartItems.length; i++) {
            if (cartItems[i].id === id) {
                deletedQty = cartItems[i].itemQuantity;
                deletedCost = cartItems[i].price
                break;
            }
        }

        setCartItems((prevCart) => prevCart.filter((item) => item.id !== id));
        setProductInfo((prevInfo) => prevInfo.map((item) => item.id === id ? {...item, quantity: item.quantity + deletedQty} : item))
        setTotal((prevTotal) => prevTotal - (deletedQty * deletedCost))
    }

    // A function that will empty the current shopping cart, return the stock to the items, and reset the cart total
    function handleEmptyCart() {
        let deletedQty = 0; // Holds the Qty of items when ID matches
        // Loops through and empties items, plus should return the stock
        for (let i = 0; i < cartItems.length; i++) {
            deletedQty = cartItems[i].itemQuantity;
            setProductInfo((prevInfo) => prevInfo.map((item) => item.id === cartItems[i].id ? {...item, quantity: item.quantity + deletedQty} : item))
        }
        setCartItems([]);
        setTotal(0);
    }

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
    async function handleOnSubmit (e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (clothesArticle.id === -1) {
            try {
                await axios.post("http://localhost:3000/data",
                    {...clothesArticle, id: parseInt((Math.random() * 10000 + 50).toFixed(0))
                    }).then((response) => setResponseMessage(response.data.message));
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
                await axios.patch(`http://localhost:3000/data/${clothesArticle.id}`, clothesArticle)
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
            await axios.delete(`http://localhost:3000/data/${id}`)
                .then((response) => setResponseMessage(response.data.message))
                .then(() => getProductsFromDB());
        } catch (error) {
            console.log(error);
        }
    }

    // Function to handle setting an item up for editing
    const handleOnEdit = (id:number) => {
        if (!showForm) {setShowForm(true)}
        const itemToEdit:ClothingProduct = productInfo.find((item) => item.id === id);
        if (!itemToEdit) {throw new Error(`Item with ID ${id} not found!`)};
        setClothesArticle({...itemToEdit});
    }

    return (
        <div>
            <div>
                <NavBar />
            </div>
            <div className="addItemFormDiv">
                <button className="addItemBtn" onClick={() => setShowForm(!showForm)}>{showForm ? "Close Form" : "Add New Item"}</button>
                {showForm &&
                <FormComponent clothesArticle={clothesArticle} handleOnSubmit={handleOnSubmit} handleOnChange={handleOnChange} responseMessage={responseMessage}/>
                }
            </div>
            <div>
                <ItemsContainer data={productInfo} clothesInfo={productInfo} handleQtyChange={handleQuantityChange} handleAddtoCart={handleAddtoCart} handleOnDeleteFromDB={handleOnDeleteFromDB} handleOnEdit={handleOnEdit}/>
            </div>
            <div className="cartDiv">
                <CheckoutContainer cartItems={cartItems} total={total} toggleIsVisible={toggleIsVisible} isVisible={isVisible} handleOnDelete={handleOnDelete} handleEmptyCart={handleEmptyCart}/>
                <div className={`cartBtn ${isVisible ? "closed" : "open"}`} onClick={toggleIsVisible}><p>&#x1F6D2; Cart</p>{ cartItems.length !== 0 && <div className="alertDot"></div>}</div>
            </div>
        </div>
    )
}

export default  ThriftHappens;