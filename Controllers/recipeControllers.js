const recipes=require('../Model/recipeModel')

// getAllRecipes

exports.getAllRecipeController=async(req,res)=>{
    console.log("inside getAllrecipe function");

    try{
        const allRecipes=await recipes.find()
        res.status(200).json(allRecipes)
    }catch(err){
        res.status(401).json(err)
    }
    
}

// getArecipe
exports.getArecipe=async(req,res)=>{
    console.log("inside getArecipe function");
    const {id}=req.params

    try{
        const viewRecipe=await recipes.findOne({_id:id})
        res.status(200).json(viewRecipe)
    }catch(err){
        res.status(401).json(err)
    }
    
}

exports.getRelatedRecipe=async(req,res)=>{
    console.log("related recipe function");
    const cuisine=req.query.cuisine
    
    try{
        const relatedRecipe=await recipes.find({cuisine})
        res.status(200).json(relatedRecipe)
    }catch(err){
        res.status(401).json(err)
    }
}

exports.addRecipeController = async (req, res) => {
  console.log('inside addrecipe function');
  const {
    name, ingredients, instructions, prepTimeMinutes,
    cookTimeMinutes, servings, difficulty, cuisine,
    caloriesPerServing, image, mealType
  } = req.body;

  try {
    console.log("try");
    console.log(req.body);

    const existingRecipe = await recipes.findOne({ name });
    if (existingRecipe) {
      console.log("recipe already exist");
      res.status(406).json('recipe already exist ... please add another one');
    } else {
      const newRecipe = new recipes({
        name, ingredients, instructions, prepTimeMinutes,
        cookTimeMinutes, servings, difficulty, cuisine,
        caloriesPerServing, image, mealType
      });

      await newRecipe.save(); // 💥 PROBABLY FAILING HERE
      res.status(200).json(newRecipe);
    }
  } catch (err) {
    console.log("catch error");
    console.log(err); // ⛔ Log this properly
    res.status(401).json(err); // Not a good status for server error
  }
};
// deleteRecipes
exports.deleteRecipes=async(req,res)=>{
    console.log("inside delete function");
    const{id}=req.params

    try{
        const removeRecipe=await recipes.findByIdAndDelete({_id:id})
        res.status(200).json(removeRecipe)
    }catch(err){
         res.status(401).json(err)
    }
}
exports.editRecipeController = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Check if recipe exists
    const recipe = await recipes.findById(id);
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    // Update and save the recipe
    Object.assign(recipe, updates); // Copy all updates to the recipe
    recipe.updatedAt = new Date(); // Add update timestamp
    await recipe.save();

    res.status(200).json(recipe);
  } catch (error) {
    console.error('Edit recipe error:', error);
    res.status(500).json({ message: 'Error updating recipe', error: error.message });
  }
};