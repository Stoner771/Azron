import { z } from "zod";
import { createInsertSchema } from "drizzle-zod";

// Cart item schema
export const cartItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  price: z.string(),
  platform: z.enum(["android", "pc", "ios"]),
  duration: z.string(),
  features: z.array(z.string()),
  quantity: z.number().min(1).default(1)
});

export type CartItem = z.infer<typeof cartItemSchema>;

// Payment method schema
export const paymentMethodSchema = z.enum([
  "upi",
  "paytm",
  "phonepe",
  "googlepay",
  "netbanking",
  "card",
  "crypto_bitcoin",
  "crypto_ethereum",
  "crypto_usdt"
]);

export type PaymentMethod = z.infer<typeof paymentMethodSchema>;

// Order schema
export const orderSchema = z.object({
  id: z.string(),
  items: z.array(cartItemSchema),
  totalAmount: z.string(),
  paymentMethod: paymentMethodSchema,
  paymentStatus: z.enum(["pending", "completed", "failed", "verified"]),
  customerInfo: z.object({
    email: z.string().email(),
    phone: z.string(),
    discordId: z.string().optional(),
    telegramId: z.string().optional()
  }),
  paymentProof: z.string().optional(), // Screenshot URL
  createdAt: z.string(),
  verifiedAt: z.string().optional()
});

export type Order = z.infer<typeof orderSchema>;

export const createOrderSchema = orderSchema.omit({
  id: true,
  createdAt: true,
  verifiedAt: true
});

export type CreateOrder = z.infer<typeof createOrderSchema>;