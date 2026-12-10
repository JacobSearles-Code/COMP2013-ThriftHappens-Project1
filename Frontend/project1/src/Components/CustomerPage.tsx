import useProducts from "../Hooks/useProducts";
import useCart from "../Hooks/useCart";
import NavBar from "./NavBar";
import ItemsContainer from "./ItemsContainer";
import CheckoutContainer from "./CheckoutContainer";

export default function CustomerPage() {
    const { productInfo, setProductInfo } = useProducts();
    const { cartItems, total,
        handleQuantityChange, handleAddtoCart,
        handleOnDelete, handleEmptyCart, isVisible, toggleIsVisible
    } = useCart(setProductInfo);
    return (
        <div>
            <NavBar />
            <h1 className="pageHeader">Welcome to Thrift Happens</h1>
                <ItemsContainer mode="customer" data={productInfo} clothesInfo={productInfo} handleQtyChange={handleQuantityChange} handleAddtoCart={handleAddtoCart}/>
            <div className="cartDiv">
                <CheckoutContainer cartItems={cartItems} total={total} toggleIsVisible={toggleIsVisible} isVisible={isVisible} handleOnDelete={handleOnDelete} handleEmptyCart={handleEmptyCart}/>
                <div className={`cartBtn ${isVisible ? "closed" : "open"}`} onClick={toggleIsVisible}><p>&#x1F6D2; Cart</p>{ cartItems.length !== 0 && <div className="alertDot"></div>}</div>
            </div>
        </div>
    );
}