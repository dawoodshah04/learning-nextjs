import { z } from 'zod';

export const messageSchema = z.object({
    content: z.string()
    .min(6,"Content Must be of atleast 6 characters")
    .max(300,"Content Must not be longer than 300 characters")
}); 


