import dotenv from "dotenv";
import app from "./app.js";
import ConnectDB from "./db/index.js"
dotenv.config({
    path:"./.env",
});


const port = process.env.PORT || 3000

ConnectDB()
  .then(()=>
  {
    app.listen(port, () => {
      console.log(`Example app listening on port http://localhost:${port}`);
    })
  })
  
  .catch((err)=>{
    console.log("Error Connecting MONGODB",err);
    process.exit(1);
  })
  




