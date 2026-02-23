import { useState, useEffect } from 'react';
import { validateField, validate } from "../utils/validation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './RecipeSubmissionForm.css';



const RecipeSubmissionForm = () => {
    const preSet = {
        title: "",
        description: "",
        servings: "",
        difficulty: "",
        category: "",
        cuisine: "",
        imageUrl: "",
        ingredients: [],
        ingName: "",
        ingQuantity: 0,
        ingUnit: "",
    }

    const [formData, setFormData] = useState(preSet);
    const [errors, setErrors] = useState({});
    const [submittedRecipe, setSubmittedRecipe] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        const error = validateField(name, value);
        setErrors(prev => ({
            ...prev,
            [name]: error
        }));
    };

    const handleAddIngredient = (e) => {
        e.preventDefault();

        const nameError = validateField('ingName', formData.ingName);
        const qtyError = validateField('ingQuantity', formData.ingQuantity);
        const unitError = validateField('ingUnit', formData.ingUnit);

        if (nameError || qtyError || unitError) {
            setErrors(prev => ({
                ...prev,
                ingName: nameError,
                ingQuantity: qtyError,
                ingUnit: unitError
            }));
            return;
        }

        const newIngredient = {
            name: formData.ingName,
            quantity: formData.ingQuantity,
            unit: formData.ingUnit
        };

        setFormData(prev => ({
            ...prev,
            ingredients: [...prev.ingredients, newIngredient],
            ingName: "",
            ingQuantity: "",
            ingUnit: ""
        }));

        toast.success(`${formData.ingName} added successfully!`);
    };

    const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
        setSubmittedRecipe(formData);

        toast.success("Recipe submitted successfully!");

        setFormData(preSet);
    }
};


    return (
        <>
            <div className='page-container'>
                <h1>Create a Recipe</h1>
                <p>*Fill out each field carefully, then submit your recipe.</p><br />
                <form onSubmit={handleSubmit}>
                    <label htmlFor="imageUrl">Recipe Image: </label>
                    <input type="text" name="imageUrl" placeholder='imageUrl' value={formData.imageUrl} onChange={handleInputChange} />
                    {errors.imgUrl && <p className="error">{errors.imgUrl}</p>}
                    <label htmlFor="recipeTitle">Recipe Title:</label>
                    <input type="text" id="recipeTitle" placeholder="3-50 characters" minLength={3} maxLength={50} required onChange={handleInputChange} value={formData.title} name="title" />
                    {errors.title && <p className="error">{errors.title}</p>}
                    <label htmlFor="description">Description:</label>
                    <textarea type="text" id="description" placeholder="10-500 characters" minLength={10} maxLength={500} required onChange={handleInputChange} value={formData.description} name="description" />
                    {errors.description && <p className="error">{errors.description}</p>}
                    <label htmlFor="servings">Servings:</label>
                    <input type="number" id="servings" required min={1} max={20} placeholder='1-20' onChange={handleInputChange} value={formData.servings} name="servings" />
                    {errors.servings && <p className="error">{errors.servings}</p>}
                    <label htmlFor="difficultyLevel">Difficulty Level:</label>
                    <select name="difficulty" id="difficultyLevel" required onChange={handleInputChange} value={formData.difficulty}>
                        <option value="">None</option>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>
                    <label htmlFor="category">Category:</label>
                    <select name="category" id="category" required onChange={handleInputChange} value={formData.category}>
                        <option value="">None</option>
                        <option value="Appetizer">Appetizer</option>
                        <option value="Main Course">Main Course</option>
                        <option value="Dessert">Dessert</option>
                        <option value="Side Dish">Side Dish</option>
                        <option value="Beverage">Beverage</option>
                    </select>
                    <label htmlFor="cuisineType">Cuisine Type:</label>
                    <select name="cuisine" id="cuisineType" required onChange={handleInputChange} value={formData.cuisine}>
                        <option value="">None</option>
                        <option value="American">American</option>
                        <option value="Italian">Italian</option>
                        <option value="Mexican">Mexican</option>
                        <option value="Asian">Asian</option>
                        <option value="Mediterranean">Mediterranean</option>
                        <option value="Other">Other</option>
                    </select>
                    <br />
                    <h2>Dynamic Ingredients</h2>
                    <p>*Add Ingredients</p>
                    <label htmlFor="Name">Name</label>
                    <input type="text" required minLength={2} maxLength={50} onChange={handleInputChange} value={formData.ingName} name="ingName" />
                    {errors.ingName && <p className="error">{errors.ingName}</p>}
                    <label htmlFor="Quantity">Quantity</label>
                    <input type="number" required min={0.1} max={1000} onChange={handleInputChange} value={formData.ingQuantity} name="ingQuantity" />
                    {errors.ingQuantity && <p className="error">{errors.ingQuantity}</p>}
                    <label htmlFor="Unit">Unit</label>
                    <select id="Unit" onChange={handleInputChange} value={formData.ingUnit} name="ingUnit">
                        <option value="">None</option>
                        <option value="Gallons">Gallons</option>
                        <option value="Quarts">Quarts</option>
                        <option value="Pints">Pints</option>
                        <option value="Cups">Cups</option>
                        <option value="Ounces">Ounces</option>
                        <option value="Tablespoons">Tablespoons</option>
                        <option value="Teaspoons">Teaspoons</option>
                        <option value="Pounds">Pounds</option>
                        <option value="Grams">Grams</option>
                        <option value="Pieces">Pieces</option>
                    </select>
                    {errors.ingUnit && <p className="error">{errors.ingUnit}</p>}
                    <button id="addIngredient" onClick={handleAddIngredient}>Add Ingredient</button>
                    <div className="submitBtn">
                        <button id="formSubmit" type='Submit'>Submit Recipe</button>
                    </div>
                </form>
                <ToastContainer
                position='top-right'
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnHover
                />
                  {submittedRecipe &&  
                  <div className="recipe-card">
                        <h2>{submittedRecipe.title}</h2>

                        {submittedRecipe.imageUrl && (
                            <img
                                src={submittedRecipe.imageUrl}
                                alt={submittedRecipe.title}
                                className="recipe-image"
                            />
                        )}

                        <p>{submittedRecipe.description}</p>

                        <p><strong>Servings:</strong> {submittedRecipe.servings}</p>
                        <p><strong>Difficulty:</strong> {submittedRecipe.difficulty}</p>
                        <p><strong>Category:</strong> {submittedRecipe.category}</p>
                        <p><strong>Cuisine:</strong> {submittedRecipe.cuisine}</p>

                        <h3>Ingredients</h3>
                        <ul>
                            {submittedRecipe.ingredients.map((ing, i) => (
                                <li key={i}>
                                    {ing.quantity} {ing.unit} {ing.name}
                                </li>
                            ))}
                        </ul>
                    </div>}
            </div>
        </>
    )
}

export default RecipeSubmissionForm