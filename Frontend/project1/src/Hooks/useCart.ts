import {type SetStateAction, useState, type Dispatch} from "react";
import {type CartItems} from "../Types/authTypes.ts";
import type {ClothingProduct} from "../Data/data.ts";

// Had to look up Dispatch due to how I was modifying my states in order to keep app working
export default function useCart(setProductInfo: Dispatch<SetStateAction<ClothingProduct[]>>) {
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const [cartItems, setCartItems] = useState<CartItems[]>([])
    const [total, setTotal] = useState<number>(0);

    // Handles quantity change while ensuring value stays within range of 0 and stock quantity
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
    return {
        cartItems, total, handleAddtoCart, handleQuantityChange,
        handleOnDelete, handleEmptyCart, toggleIsVisible, isVisible
    };
}