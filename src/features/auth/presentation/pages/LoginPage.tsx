import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";

import { useAuthStore } from "../store/useAuthStore";
import { loginSchema, type LoginFormData } from "../schemas/auth-schemas";
import { AuthLayout } from "../layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldGroup, FieldSet } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    const success = await login(data.email, data.password);

    if (success) {
      toast.success("Inicio de sesión exitoso", {
        description: "Bienvenido de nuevo",
      });
      navigate("/");
    } else {
      toast.error("Error al iniciar sesión", {
        description: "Email o contraseña incorrectos",
      });
    }
  };

  return (
    <AuthLayout
      title="Iniciar Sesión"
      subtitle="Ingresa a tu cuenta para gestionar tus deudas"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <FieldSet>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                {...register("email")}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.email.message}
                </p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="password">Contraseña</FieldLabel>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                {...register("password")}
                aria-invalid={!!errors.password}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.password.message}
                </p>
              )}
            </Field>
          </FieldGroup>
        </FieldSet>

        <Button type="submit" className="mt-6 w-full" disabled={isSubmitting}>
          Iniciar Sesión
        </Button>
      </form>

      <Separator className="my-6" />

      <p className="flex items-center justify-center gap-1 text-sm text-gray-600">
        ¿No tienes cuenta?
        <Link
          to="/auth/register"
          className="font-medium text-blue-600 hover:text-blue-500"
        >
          Regístrate
        </Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
