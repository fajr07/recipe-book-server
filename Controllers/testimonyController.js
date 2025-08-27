const testimonials=require('../Model/testiMonyModel')

exports.addTestiMonyController=async(req,res)=>{
    console.log("inside testimony function");
    const{name,email,message}=req.body

    try{
        const newTestimony=new testimonials({
            name,email,message
        })
        await newTestimony.save()
        res.status(200).json(newTestimony)
    }catch(err){
        res.status(401).json(err)
    }
}

// getTestmonials

exports.getTestimonials=async(req,res)=>{
    console.log("inside get testimonials");

    try{
        const allTestimonials=await testimonials.find()
        res.status(200).json(allTestimonials)
    }catch(err){
        res.status(401).json(err)
    }
}

// updateStatus
exports.updateStatusController=async(req,res)=>{
    console.log("inside update status");

    const{id}=req.params
    const status=req.query.status
    try{
        const updateTestimony=await testimonials.findById({_id:id})
        updateTestimony.status=status
        await updateTestimony.save()
        res.status(200).json(updateTestimony)
    }catch(err){
        res.status(401).json(err)
    }
    
}


