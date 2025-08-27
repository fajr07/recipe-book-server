const express=require('express')
const recipeController=require('./Controllers/recipeControllers')
const testiMonyController=require('./Controllers/testimonyController')
const userController=require('./Controllers/userController')
const jwtMiddleware = require('./Middlewares/jwtMiddileware')
const downloadController=require('./Controllers/downloadController')
const saveRecipeController=require('./Controllers/saveRecipeController')

const router=new express.Router()

// all-recipes
router.get('/all-recipes',recipeController.getAllRecipeController)

// add-testimony
router.post('/add-testimony',testiMonyController.addTestiMonyController)

// register
router.post('/register',userController.registerController)

// login
router.post('/login',userController.loginController)

// viewRecipe
router.get('/view/:id/recipe',jwtMiddleware,recipeController.getArecipe)

// relatedRecipe
router.get('/related-recipes',jwtMiddleware,recipeController.getRelatedRecipe)

// downloads
router.post('/downloads/:recipeId',jwtMiddleware,downloadController.addDownloadController)

// save-recipe
router.post('/recipe/save',jwtMiddleware,saveRecipeController.addSaveRecipes)

// getSavedRecipe
router.get('/saved-recipes',jwtMiddleware,saveRecipeController.getSavedRecipe)

// remove recipe
router.delete('/recipe/:id/remove',jwtMiddleware,saveRecipeController.removeRecipe)

// get-testimony
router.get('/all-testimonials',testiMonyController.getTestimonials)

// get-testimony
router.get('/all-testimonial/:id',jwtMiddleware,testiMonyController.updateStatusController)

// get-allDownloads
router.get('/all-downloads',jwtMiddleware,downloadController.getAllDownloads)

// get-all-users
router.get('/all-users',jwtMiddleware,userController.getAllUsers)

// add-recipe
router.post('/recipes/add',jwtMiddleware,recipeController.addRecipeController)

// edit-recipe
router.put('/recipes/edit/:id',jwtMiddleware,recipeController.editRecipeController)

// delete-recipe
router.delete('/recipes/:id/delete',jwtMiddleware,recipeController.deleteRecipes)

module.exports=router