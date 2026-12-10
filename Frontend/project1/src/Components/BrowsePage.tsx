import useProducts from "../Hooks/useProducts";
import ItemsContainer from "./ItemsContainer";

export default function BrowsePage() {
    const { productInfo } = useProducts();
    return (
        <div>
            <h1 className="pageHeader">Browse Our Inventory</h1>
            <p className="pageHeader">You are not logged in, but feel free to browse!</p>
            <ItemsContainer data={productInfo} mode="public" />
        </div>
    );
}