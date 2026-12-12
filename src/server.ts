import express from "express" 
import slowMiddleware from "./middlewares/slowMiddleware.js";
import requestLogger from "./middlewares/requestLogger.js";

const app = express() ;
const PORT = 3000 ;


app.use(express.json()) ;


app.get("/health", requestLogger, (req, res) => {
    return res.status(200).json({status : "ok"}) ;
})

app.get("/slow", requestLogger, slowMiddleware, (req, res) => {
    return res.status(200).json({message : "done"}) ;
})


app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`) ;
})