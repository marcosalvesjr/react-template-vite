import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  createUserSchema,
  type ICreateUserData,
} from "../schemas/createUserSchema";
import { useCreateUser } from "../api/createUser";

export default function CreateUserForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createUserSchema),
  });
  const createUserMutation = useCreateUser();

  const onSubmit = (data: ICreateUserData) => {
    createUserMutation.mutate(data);
  };
  console.log(errors);
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="">Nome</label>
        <input
          className="border border-gray-200 px-2 py-1 rounded-md"
          type="text"
          {...register("name")}
        />
        {errors.name && <span>{errors.name.message}</span>}
      </div>
      <div>
        <label htmlFor="">E-mail</label>
        <input
          className="border border-gray-200 px-2 py-1 rounded-md"
          type="email"
          {...register("email")}
        />
        {errors.email && <span>{errors.email.message}</span>}
      </div>
      <div>
        <label htmlFor="">Senha</label>
        <input
          className="border border-gray-200 px-2 py-1 rounded-md"
          type="password"
          {...register("password")}
        />
        {errors.password && <span>{errors.password.message}</span>}
      </div>
      <button
        className="border border-gray-200 px-2 py-1 rounded-md"
        type="submit"
        disabled={isSubmitting}
      >
        {createUserMutation.isPending ? "Salvando" : "Criar usuário"}
      </button>
    </form>
  );
}
