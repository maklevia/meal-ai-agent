import z from "zod";

export type SocketErrorCode =
  | 'UNAUTHENTICATED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'VALIDATION_FAILED'
  | 'CONFLICT'
  | 'RATE_LIMITED'
  | 'INTERNAL';

export interface SocketErrorBody {
  code: SocketErrorCode;
  message: string;
  details?: unknown;
}

export type SocketAck<TData = null> =
  | { ok: true; data: TData }
  | { ok: false; error: SocketErrorBody };

 export const quantitySchema = z.object({
  amount: z.number().positive(),
  units: z.string().trim().min(1).max(50),
}); 

export const productNameSchema = z.string().trim().min(1).max(255)

export type QuantityDto = z.infer<typeof quantitySchema>
export interface ApiErrorBody {
  error: string;
  details?: Array<{ path: string; message: string }>;
}
