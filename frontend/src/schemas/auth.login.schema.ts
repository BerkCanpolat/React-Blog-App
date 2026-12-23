import z from "zod";

export const loginSchema = z
    .object({
        email: z
            .string()
            .email("Geçerli bir email giriniz!"),

        password: z
            .string()
            .min(1, "Şifre Gereklidir!")
    });

    export type LoginFormData = z.infer<typeof loginSchema>;