import { z } from "zod"

export const signInSchema = z.object({
  email: z.string({ message: "Email é obrigatório" })
    .min(1, "Email é obrigatório")
    .email("Email inválido"),
  password: z.string({ message: "Senha é obrigatória" })
    .min(1, "Senha é obrigatória")
    .min(6, "Senha deve ter pelo menos 6 caracteres")
    .max(100, "Senha deve ter no máximo 100 caracteres"),
})

export type SignInInput = z.infer<typeof signInSchema>
