import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import Credentials from "next-auth/providers/credentials"
import { ZodError } from "zod"
import { prisma } from "@/lib/prisma"
import { signInSchema } from "@/lib/validations/auth"
import { verifyPassword } from "@/lib/auth/password"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const { handlers, signIn, signOut, auth } = (NextAuth as any)({
  adapter: PrismaAdapter(prisma),
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email", placeholder: "seu@email.com" },
        password: { label: "Senha", type: "password", placeholder: "••••••••" },
      },
      authorize: async (credentials) => {
        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const { email, password } = await signInSchema.parseAsync(credentials as any)
          
          // Buscar prestador pelo email
          const provider = await prisma.provider.findUnique({
            where: { email }
          })
          
          if (!provider) {
            throw new Error("Credenciais inválidas.")
          }
          
          // Verificar senha
          const isValidPassword = await verifyPassword(password, provider.password)
          
          if (!isValidPassword) {
            throw new Error("Credenciais inválidas.")
          }
          
          // Retornar dados do usuário para a sessão
          return {
            id: provider.id.toString(),
            email: provider.email,
            name: provider.name,
          }
        } catch (error) {
          if (error instanceof ZodError) {
            // Retorna null para indicar que as credenciais são inválidas
            return null
          }
          
          // Re-throw outros erros
          throw error
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
})
