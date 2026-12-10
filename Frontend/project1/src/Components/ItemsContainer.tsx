import ItemCard from './ItemCard.tsx'
import type {ItemContainerProps} from "../Types/authTypes.ts";


function ItemsContainer({
                            data, handleQtyChange, handleAddtoCart, handleOnDeleteFromDB, handleOnEdit, mode
                        }: ItemContainerProps) {

    return (<div className="cardContainer">
            {/* Maps incoming data to ItemCards to display all items */}
            {data.map((clothes) => (
                <ItemCard key={clothes.id} clothesInfo={clothes} mode={mode}
                                  handleQtyChange={(value) => {
                                      console.log("ItemsContainer received:", clothes.id, value);
                                      handleQtyChange?.(clothes.id, value);
                                  }}
                                  handleAddtoCart={handleAddtoCart} handleOnDeleteFromDB={handleOnDeleteFromDB}
                                  handleOnEdit={handleOnEdit}
                    />)
            )}

        </div>)
}

export default ItemsContainer;