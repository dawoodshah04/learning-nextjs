import { z } from 'zod';

export const verifySchema = z.object({
    code: z.string().length(6,'Validation Code must be of 6 digits'),
}); 