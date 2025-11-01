import { ApiResponse } from "../utils/Api-Responses.js";
import { asyncHandler } from "../utils/async-handler.js";
/*const healthCheck = async (req,res,next)=>{
    try{
        const user=await getUserFromDB()
        res.status(200).json(new ApiResponse(200,{message:"Server is Running"}))
    }
    catch(err)
    {
        next(err)
    }
};
*/

const healthCheck=asyncHandler(async(req,res)=>
{
    res.status(200).json(new ApiResponse(200,{message:"Server is running"}));
});
export {healthCheck};