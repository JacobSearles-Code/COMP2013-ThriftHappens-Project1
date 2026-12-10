import type { JwtPayload } from "jwt-decode";
import type {ClothingCategory, ClothingProduct, ClothingSize, Fit} from "../Data/data.ts";
import {type SubmitEvent, type ChangeEvent} from "react";

export interface AuthFormData {
    username: string;
    password: string;
}

export type AuthMode = "login" | "register";
export type UserRole = "admin" | "customer" | "public";

export interface AuthResponse {
    message: string;
    token?: string;
}

export interface useAuthFormReturn {
    formData: AuthFormData;
    postResponse: string;
    loading: boolean;
    handleOnChange: (e: ChangeEvent<HTMLInputElement>) => void;
    handleOnSubmit: (e: ChangeEvent<HTMLFormElement>) => void;
}

export interface LoginFormComponentProps extends useAuthFormReturn {
    currentPage: string;
    nextPage: AuthMode;
}

export interface AuthToken extends JwtPayload {
    id: string;
    username: string;
    role: UserRole;
}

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
    clothesInfo?: ClothesInfo[];
    handleQtyChange?: (id: number, value: number) => void;
    handleAddtoCart?: (cartItem: CartItems) => void;
    handleOnDeleteFromDB?: (id: number) => void;
    handleOnEdit?: (id:number) => void;
    mode: UserRole;
}

// Interface of props passed to the Clothing Card (includes functions)
export interface ClothingCardProps {
    clothesInfo: ClothingProduct;
    handleQtyChange?: (value: number) => void;
    handleAddtoCart?: (cartItem: CartItems) => void;
    handleOnDeleteFromDB?: (id: number) => void;
    handleOnEdit?: (id: number) => void;
    mode: UserRole;
}

// Interface to pass props to form component
export interface FormComponentProps {
    clothesArticle: ClothingProduct,
    handleOnSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
    handleOnChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
    responseMessage: string;
}