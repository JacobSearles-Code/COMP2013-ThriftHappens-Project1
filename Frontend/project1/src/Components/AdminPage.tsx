import useInventory from "../Hooks/useInventory";
import ItemsContainer from "./ItemsContainer";
import FormComponent from "./FormComponent";

export default function AdminPage() {
    const { productInfo, clothesArticle, responseMessage, handleOnChange,
        handleOnSubmit, handleOnDeleteFromDB, handleOnEdit, showForm
    } = useInventory();
    return (
        <div>
            <h1 className="pageHeader">Inventory Dashboard</h1>
            <div className="MainAppBody">
                {showForm &&
                <FormComponent clothesArticle={clothesArticle}
                               responseMessage={responseMessage}
                               handleOnChange={handleOnChange}
                               handleOnSubmit={handleOnSubmit} /> }
                <ItemsContainer data={productInfo} mode="admin"
                                handleOnDeleteFromDB={handleOnDeleteFromDB}
                                handleOnEdit={handleOnEdit}
                                clothesInfo={productInfo}/>
            </div>
        </div>
    );
}