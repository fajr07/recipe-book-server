const recipes = require("../Model/recipeModel");
const saverecipes = require("../Model/saveRecipeModel");

exports.addSaveRecipes=async(req,res)=>{
    console.log("save recipe function");
    const{id,name,image,cuisine}=req.body
    const userId=req.payload

    try{
        const existingRecipe=await saverecipes.findOne({recipeId:id})
        if(existingRecipe){
            res.status(406).json("selected recipe already in your collection")
        }else{
            const newRecipe=new saverecipes({
                recipeId:id,recipeName:name,image,cuisine,userId
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
    }catch(err){
        res.status(401).json(err)
    }
    
}

exports.getSavedRecipe=async(req,res)=>{
    console.log("inside get saved recipe");
    
    const userId=req.payload
    try{
        const allSavedRecipes=await saverecipes.find({userId})
        res.status(200).json(allSavedRecipes)
    }catch(err){
        res.status(401).json(err)
    }
}

exports.removeRecipe=async(req,res)=>{
    console.log("inside remove recipe function");
    const {id}=req.params

    try{
        const removeRecipe=await saverecipes.findByIdAndDelete({_id:id})
        res.status(200).json(removeRecipe)
    }catch(err){
        res.status(401).json(err)
    }
}