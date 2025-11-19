import { z } from 'zod';

export const verifySchema = z.object({
    identifier: z.string(), // email 
    password: z.string()
}); 
