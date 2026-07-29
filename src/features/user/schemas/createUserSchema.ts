import z from "zod";

export const createUserSchema = z.object({
  name: z.string().min(3, "O nome de usuário é obrigatório."),
  email: z.string().email("Formato inválido."),
  password: z.string().min(6, "A senha precisa ter pelo menos 6 caracteres."),
});

export type ICreateUserData = z.infer<typeof createUserSchema>;
