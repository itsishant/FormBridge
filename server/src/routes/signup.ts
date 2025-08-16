import { Request, Response } from "express";
import { user } from "../db";

export class AuthController {
    static async SignUp (req: Request, res: Response){
        const {username, password} = req.body;
        
        try{
        const createUser = await user.create({username, password});

        if(createUser) return res.status(200).json({message: "User created successfully"})
        
        } catch (error) {
            return res.status(500).json({
                message: "Internal server error"
            })
        }
    }
}