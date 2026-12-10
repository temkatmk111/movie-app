import { z } from "zod";
import { Control } from "react-hook-form";
export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter least 2 letters")
    .regex(/^\p{L}+$/u, "Use letters only."),
  phoneNumber: z.string().regex(/^\d{8}$/, "Enter exactly 8 digits."),
});

export type RegistrationPayload = {
  name: string;
  phoneNumber: string;
};

export type registerValue = z.infer<typeof registerSchema>;
export type registerValueProps = {
  control: Control<registerValue>;
  name: keyof registerValue;
};

