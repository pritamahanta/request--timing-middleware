import type {Request, Response, NextFunction} from "express"
import slowMiddleware from "./slowMiddleware.js"


export default function requestLogger(req : Request, res : Response, next : NextFunction) {
    const start = performance.now()

    res.on("finish", () => {
        const duration = performance.now() - start ;
        console.log(`${req.method} ${req.originalUrl} ${req.statusCode} ${duration.toFixed(2)}ms`) ;
    })

    next() ;
}