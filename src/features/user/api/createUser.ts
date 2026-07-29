import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { ICreateUserData } from "../schemas/createUserSchema";

// 1. Função pura do Axios
const createUser = async (data: ICreateUserData) => {
  const response = await api.post("/users", data);
  return response.data;
};

// 2. Hook customizado do React Query
export const useCreateUser = () => {
  return useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      // Aqui você poderia invalidar queries para recarregar listas, ex:
      // queryClient.invalidateQueries({ queryKey: ['users'] })
      alert("Usuário criado com sucesso!");
    },
    onError: (error) => {
      console.error("Erro ao criar usuário", error);
      alert("Falha ao criar usuário.");
    },
  });
};
