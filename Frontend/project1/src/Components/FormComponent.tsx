import type { FormComponentProps } from "../Types/authTypes.ts";
import type { Fit, ClothingSize, ClothingCategory } from "../Data/data.ts";

const fit: Fit[] = ['men','women','kids'];
const clothingCategory: ClothingCategory[] = ['t-shirt','shirt','hoodie','pants','shorts'];
const clothingSize: ClothingSize[] = ['XS','S','M','L','XL','XXL'];

function FormComponent({
    clothesArticle,
    handleOnSubmit,
    handleOnChange,
    responseMessage,
    }: FormComponentProps) {

    return (
        <div className="addItemDiv">
            <form onSubmit={handleOnSubmit}>
                <label htmlFor="name">Name: </label><input type="text" name="name" id="name" value={clothesArticle.name} onChange={handleOnChange}/>
                <br/>
                <label htmlFor="image">Image: </label><input type="text" name="image" id="image" value={clothesArticle.image} onChange={handleOnChange}/>
                <br/>
                <label htmlFor="fit">Fit: </label>
                <select name="fit" id="fit" value={clothesArticle.fit} onChange={handleOnChange}>
                    {fit.map((fits) => <option key={fits} value={fits}>{fits}</option>)}
                </select>
                <br/>
                <label htmlFor="category">Category: </label>
                <select name="category" id="category" value={clothesArticle.category} onChange={handleOnChange}>
                    {clothingCategory.map((category) => <option key={category} value={category}>{category}</option> )}
                </select>
                <br/>
                <label htmlFor="color">Color: </label><input type="text" name="color" id="color" value={clothesArticle.color} onChange={handleOnChange}/>
                <br/>
                <label htmlFor="description">Description: </label><textarea name="description" id="description" value={clothesArticle.description} onChange={handleOnChange}/>
                <br/>
                <label htmlFor="size">Size: </label>
                <select name="size" id="size" value={clothesArticle.size} onChange={handleOnChange}>
                    {clothingSize.map((size) => <option key={size} value={size}>{size}</option>)}
                </select>
                <br/>
                <label htmlFor="price">Price: </label><input type="number" name="price" id="price" min="0" step="0.50" onChange={handleOnChange} value={clothesArticle.price}/>
                <br/>
                <label htmlFor="quantity">Quantity: </label><input type="number" name="quantity" id="quantity" min="0" step="1" onChange={handleOnChange} value={clothesArticle.quantity}/>
                <br/>
                <button>Submit</button>
            </form>
            <p>{responseMessage}</p>
        </div>
    )
}

export default FormComponent;