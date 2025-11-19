import { z } from 'zod';


export const usernameValidation = z.string().min(2,"Username must be atleast 2 characters")
.max(12,"Username should not have more than 20 characters")
.regex(/^[a-zA-Z0-9_]+$/,"Username must not contain characters")

export const signUpSchema = z.object({
    username: usernameValidation,
    email: z.string().email({message:"Invalid email Address"}),
    password: z.string().min(6,{message:"Password must be atleast of 6 Characters"})
});

    