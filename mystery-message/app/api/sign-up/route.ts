import dbConnect from "@/lib/dbConnect";
import { UserModel } from "@/model/User";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/helper/sendVerificationEmail";
import { success } from "zod";

export async function POST(req:Request){
    await dbConnect();


    try {
        
        const { username, email , password } = await req.json()
        const existingVerifiedUserByUsername = await UserModel.findOne({
            username,
            isVerified:true,
        });

        if(existingVerifiedUserByUsername){
            return Response.json({
                success:false,
                message:"Username is already taken"
            },{status:400});
        }

        // if user email already exists

        const existingUserByEmail = await UserModel.findOne({email});
        const verifyCode = Math.floor(10000 + Math.random()* 90000).toString();

        if (existingUserByEmail) {
            if (existingUserByEmail.isVerified) {
                return Response.json({
                success: false,
                message: "User exists already with this email"
            },{status:500})
            }else{
                const hashedPassword = await bcrypt.hash(password,10);
                existingUserByEmail.password = hashedPassword;
                existingUserByEmail.verifyCode = verifyCode;
                existingUserByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000);
                await existingUserByEmail.save();
            }
        }else{
            const hashedPassword = await bcrypt.hash(password,10);
            const expiryDate = new Date();
            expiryDate.setHours(expiryDate.getHours() +1 );


           const newUser = new UserModel({
                username,
                email,
                password:hashedPassword,
                verifyCode,
                verifyCodeExpiry:expiryDate,
                isVerified:false,
                isAcceptingMessage:true,
                messages: []
            });

            await newUser.save();
        }


        // send verification email 
        const emailResponse = await sendVerificationEmail(
            email,
            username,
            verifyCode
        );

        if(!emailResponse.success){
            return Response.json({
                success: false,
                message: emailResponse.message
            },{status:500})
        }


            return Response.json({
                success: false,
                message: "User registered successfully. Please verify your email"
            },{status:201})

    } catch (error) {
        console.error("Error in registering User",error);
        return Response.json({
            success: false,
            message: "Error in registering User"
        },
        {
            status: 500
        }
    );
    }
}