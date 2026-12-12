import type {Request, Response, NextFunction} from "express"

export default function delay(ms : number) {
    
    return function(req : Request, res : Response, next : NextFunction) {
        setTimeout(() => {
            next() ;
        }, ms);
    }
}