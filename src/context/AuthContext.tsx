import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { AppState, Platform } from "react-native";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type Cuenta = { nombre: string; correo: string; iniciales: string };
type Estado = { usuario: Cuenta | null; cargando: boolean };

const AuthContext = createContext<Estado | null>(null);

function presentarUsuario(user: User): Cuenta {
  const correo = user.email ?? "";
  const valor = user.user_metadata?.nombre ?? user.user_metadata?.full_name;
  const nombre =
    (typeof valor === "string" && valor.trim()) ||
    correo.split("@")[0] ||
    "Mi cuenta";
  const iniciales = nombre
    .split(/\s+/)
    .slice(0, 2)
    .map((palabra) => Array.from(palabra)[0])
    .join("")
    .toUpperCase();
  return { correo, nombre, iniciales };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>({
    usuario: null,
    cargando: !!supabase,
  });

  useEffect(() => {
    if (!supabase) return;
    const { auth } = supabase;
    const {
      data: { subscription },
    } = auth.onAuthStateChange((_evento, sesion) => {
      setEstado({
        usuario: sesion?.user ? presentarUsuario(sesion.user) : null,
        cargando: false,
      });
    });

    const nativo = Platform.OS !== "web";
    const refrescar = (estado: string) => {
      if (estado === "active") void auth.startAutoRefresh();
      else void auth.stopAutoRefresh();
    };
    const escucha = nativo
      ? AppState.addEventListener("change", refrescar)
      : null;
    if (nativo && AppState.currentState) refrescar(AppState.currentState);

    return () => {
      subscription.unsubscribe();
      escucha?.remove();
      if (nativo) void auth.stopAutoRefresh();
    };
  }, []);

  return <AuthContext.Provider value={estado}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const estado = useContext(AuthContext);
  if (!estado)
    throw new Error("useAuth debe utilizarse dentro de AuthProvider");
  return estado;
}
