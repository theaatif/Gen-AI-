require("dotenv").config()
const app = require("./src/app")

app.listen(3000,()=> {
    console.log("server is ruinning on port 3000"); 
})