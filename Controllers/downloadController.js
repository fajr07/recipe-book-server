const downloads=require('../Model/downloadModel')

exports.addDownloadController=async(req,res)=>{
    console.log("innside download function");
    const{recipeId}=req.params
    const{name,cuisine}=req.body

    try{
        const existingRecipe=await downloads.findOne({recipeId})
        if(existingRecipe){
            existingRecipe.count+=1
            await existingRecipe.save()
            res.status(200).json(existingRecipe)
        }else{
            const newDownloads=new downloads({
                recipeId,recipeName:name,cuisine,count:1
            })
            await newDownloads.save()
            res.status(200).json(newDownloads)
        }
    }catch(err){
        res.status(401).json(err)
    }
}

// getAllDownloads
exports.getAllDownloads=async(req,res)=>{
    console.log("inside get all downloads");
    try{
        const existingDownloads=await downloads.find()
        res.status(200).json(existingDownloads)
    }catch(err){
        res.status(401).json(err)
    }
    
}