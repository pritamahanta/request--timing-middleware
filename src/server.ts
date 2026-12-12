import express from "express" 
// import slowMiddleware from "./middlewares/slowMiddleware.js";
import requestLogger from "./middlewares/requestLogger.js";
import delay from "./middlewares/delayMiddleware.js";

const app = express() ;
const PORT = 3000 ;

app.use(requestLogger)
app.use(express.json()) ;


app.get("/health", (req, res) => {
    return res.status(200).json({status : "ok"}) ;
})

app.get("/slow", delay(200), (req, res) => {
    return res.status(200).json({message : "done"}) ;
})

app.get("/slower", delay(500), (req, res) => {
    return res.status(200).json({message : "done"}) ;
})


app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`) ;
})