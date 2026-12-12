import type {Request, Response, NextFunction} from "express" ;

export default function slowMiddleware(req : Request, res : Response, next : NextFunction) {
    setTimeout(() => {
            next() ;
    }, (200));
}