import http from "http";
import dotenv from "dotenv";
dotenv.config();
const PORT=process.env.PORT;
const server=http.createServer((req,res)=>{
    res.write("server is running");
    res.end();
})
server.listen(PORT,()=>{
    console.log("server is running");
});