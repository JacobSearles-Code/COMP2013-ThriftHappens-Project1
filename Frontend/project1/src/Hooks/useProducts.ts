import { useState, useEffect, useCallback } from "react";
import type { ClothingProduct } from "../Data/data.ts";
import axios from "axios";
import type {ClothesInfo} from "../Types/authTypes.ts";

export default function useProducts() {
    const [productInfo, setProductInfo] = useState<ClothesInfo[]>([]);
    const getProductsFromDB = useCallback(async () => {
        try {
            const { data } = await axios.get("http://localhost:3000/data");
            setProductInfo(data.sort((a: ClothingProduct,b: ClothingProduct) => b.id - a.id));
        } catch (error) {
            console.log(error);
        }
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        void getProductsFromDB(); }, [getProductsFromDB]);
    return {productInfo, getProductsFromDB, setProductInfo}
}