"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { login } from "@/services/loginService";
import { useRouter } from "next/navigation";

const loginSchema = z.object({
  email: z.string().email("Correo inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
});

type LoginForm = z.infer<typeof loginSchema>;

// helper para normalizar la respuesta del backend
function normalizeAuth(raw: any) {
  if (!raw) return null;

  const token = raw.jwToken ?? raw.JWToken;
  if (!token) return null; // sin token no guardamos

  return {
    id: raw.id ?? raw.ID ?? null,
    email: raw.email ?? raw.Email ?? null,
    username: raw.username ?? raw.Username ?? null,
    roles: raw.roles ?? raw.Roles ?? [],
    jwToken: token,
    refreshToken: raw.refreshToken ?? raw.RefreshToken ?? "",
    isVerified:
      raw.isVerified ??
      raw.IsVerified ??
      raw.emailConfirmed ??
      raw.EmailConfirmed ??
      false,
  };
}

export default function LoginPage() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("auth");
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed?.jwToken) {
        router.replace("/dashboard");
      }
    } catch {
      // ignore
    }
  }, [router]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      setErrorMessage(null);

      const resp = await login(data);
      const body = resp?.payload ?? resp ?? {};

      // si el backend marca error
      if (body?.hasError === true) {
        const msg =
          body?.errorMessage ??
          body?.message ??
          "Credenciales inválidas, intenta de nuevo.";
        throw new Error(msg);
      }

      // normaliza y valida que exista token
      const authObj = normalizeAuth(body);
      if (!authObj) {
        throw new Error("Respuesta de autenticación inválida.");
      }

      // ✅ solo guardamos si es válido
      localStorage.setItem("auth", JSON.stringify(authObj));
      router.push("/dashboard");
    } catch (error: any) {
      console.error("Error en login:", error);
      // no guardamos nada en caso de error
      setErrorMessage(error?.message ?? "Credenciales inválidas, intenta de nuevo.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-blue-100">
      <Card className="w-full max-w-md shadow-xl rounded-2xl">
        <CardHeader className="flex flex-col items-center">
          <Image src="/logo.png" alt="Logo" width={80} height={80} className="mb-2" />
          <CardTitle className="text-2xl font-bold text-blue-700">Iniciar Sesión</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Input type="email" placeholder="Correo electrónico" {...register("email")} />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
              )}
            </div>
            <div>
              <Input type="password" placeholder="Contraseña" {...register("password")} />
              {errors.password && (
                <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>
              )}
            </div>
            {errorMessage && (
              <p className="text-sm text-red-500 text-center">{errorMessage}</p>
            )}
            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Entrando..." : "Entrar"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
