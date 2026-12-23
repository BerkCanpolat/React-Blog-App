import z from "zod";

export const registerSchema = z
    .object({
        name: z
            .string()
            .min(2, "İsim en az 2 karakter olmalı!"),

        email: z
            .string()
            .email("Lütfen geçerli bir mail giriniz!"),

        password: z
            .string()
            .min(8, "Şifre en az 8 karakter olmalı!"),

        confirmPassword: z
            .string()
            .min(1, "Şifre tekrarı gereklidir!")
    })
    .refine(
        (data) => 
            data.password === data.confirmPassword,
            {
                message: "Şifreler Eşleşmiyor!",
                path: ["confirmPassword"]
            }
    
    );

    export type RegisterFormData = z.infer<typeof registerSchema>;