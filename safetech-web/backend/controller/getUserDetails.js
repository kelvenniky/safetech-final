import userModel from '../models/userModel.js'

const getUserDetails =async(req, res)=>{


   try{
     const { userId } = req.params; // Get userId from params
      
        const user = await userModel.findById(req.params.userId);


        res.status(200).json({
            data : user,
            error : false,
            success : true,
            message : "User details"
        })

        console.log("user",user)

    }catch(err){
        res.status(400).json({
            message : err.message || err,
            error : true,
            success : false
        })
    }
}
export default  getUserDetails