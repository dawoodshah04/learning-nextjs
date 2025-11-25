import { success, z } from "zod";
import dbConnect from "@/lib/dbConnect";
import { UserModel } from "@/model/User";
import { usernameValidation } from "@/schemas/signUpSchema";

const usernameQuerySearch = z.object({
    username: usernameValidation,
});

export async function GET(req: Request) {
    await dbConnect();

    //localhost:4000//api/cuu/?username=anonymous

    try {
        const { searchParams } = new URL(req.url);
        const queryParams = { username: searchParams.get("username") };


        //validation with zod
        const result = usernameQuerySearch.safeParse(queryParams)
        console.log(result)
        if (!result.success) {
            const usernameErrors = result.error.format().username?._errors
            return Response.json({ success: false, message: "Invalid username Parameters" },
                { status: 400 }
            )
        }

        const { username } = result.data;
        const existingUser = await UserModel.findOne({ username, isVerified: true });
        if (existingUser) {
            return Response.json({ success: false, message: "Username already taken" }, { status: 400 });
        }

        return Response.json({ success: true, message: "Username is available" }, { status: 200 });

    } catch (error) {
        console.error("Error in checking username", error);
        return Response.json(
            {
                success: false,
                message: "Error in checking username",
            },
            { status: 500 }
        );
    }
}

/*    username: searchParams.get('username')
+         }
+         // Validate queryParams using the schema
+         const result = usernameQuerySearch.safeParse(queryParams);
+         if (!result.success) {
+             return Response.json({
+                 message: "Invalid username parameter",
+                 errors: result.error.errors
+             }, { status: 400 });
+         }
+         // Query the database for username existence
+         const existingUser = await UserModel.findOne({ username: result.data.username });
+         return Response.json({
+             isUnique: !existingUser,
+             message: !existingUser ? "Username is available" : "Username already exists"
+         }, { status: 200 });
+     } catch (error) {
+         console.error("Error in checking username", error)
+         return Response.json({
+             message: "Error in checking username"
+         }, { status: 500 })
+     }
+ 
Code Review
[nitpick] Missing space after the colon in the object property. The code should be formatted as username: searchParams.get('username') for consistency with standard JavaScript/TypeScript formatting conventions.

Suggested change:

-             username:searchParams.get('username')
+             username: searchParams.get('username')
 */
