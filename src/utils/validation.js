export const validateField = (name, value) => {
  let error = "";

  switch (name) {
    case "title":
      if (!value || value.length < 3)
        error = "Title must be at least 3 characters.";
      break;

    case "description":
      if (!value || value.length < 10)
        error = "Description must be at least 10 characters.";
      break;

    case "servings":
      if (!value || value < 1)
        error = "Servings must be at least 1.";
      break;

    case "difficulty":
      if (!value)
        error = "Please select difficulty.";
      break;

    case "category":
      if (!value)
        error = "Please select category.";
      break;

    case "cuisine":
      if (!value)
        error = "Please select cuisine.";
      break;

    case "ingName":
      if (!value)
        error = "Ingredient name required.";
      break;

    case "ingQuantity":
      if (!value || value <= 0)
        error = "Quantity must be greater than 0.";
      break;

    case "ingUnit":
      if (!value)
        error = "Unit required.";
      break;

    case "instText":
      if (!value)
        error = "Instruction required.";
      break;

    default:
      break;
  }

  return error;
};

export const validate = (formData) => {
  const errors = {};

  Object.keys(formData).forEach((key) => {
    const error = validateField(key, formData[key]);
    if (error) errors[key] = error;
  });

  if (formData.ingredients.length === 0) {
    errors.ingredients = "Add at least one ingredient.";
  }

  if (formData.instructions.length === 0) {
    errors.instructions = "Add at least one instruction.";
  }

  return errors;
};