import { resend } from "@/lib/resend";
import VerificationEmail from "@/email/VerificationEmail";
import { ApiResponse } from "@/types/ApiResponse";

// function will must return the API_RESPONSE
// in the defined format
export const sendVerificationEmail = async (
    email: string,
    username: string,
    verifyCode: string

): Promise<ApiResponse> => {

    try {

        const { data, error } = await resend.emails.send({
        from: 'Acme <onboarding@resend.dev>',
        to: [email],
        subject: 'Mystry Message | Verif(ication Code',
        react: VerificationEmail({username, otp:verifyCode}),
  });

        return {success:true, message:"Verification email send successfully!"}
    } catch (emailError) {
        console.log("Error in sending email Verification",emailError);
        return {success:false, message:"Failed to send Verification email"}
    }
}
    