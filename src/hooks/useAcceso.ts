import { isAuthError } from "@supabase/supabase-js";
import { useEffect, useRef, useState } from "react";
import { mensajeError, validar, type Datos, type Paso } from "../lib/acceso";
import { enlaces, supabase, urlDeRetorno } from "../lib/supabase";

const vacios: Datos = { nombre: "", correo: "", clave: "", repetida: "" };
const enlaceInvalido =
  "El enlace venció o se abrió en otro dispositivo. Si ya confirmaste tu correo, inicia sesión. Para recuperar la contraseña, solicita otro enlace.";

function descartarSesionTemporal() {
  void enlaces?.auth.signOut({ scope: "local" }).catch(() => {});
}

export function useAcceso(
  inicial: "ingreso" | "registro",
  codigo?: string,
  fallo?: string,
) {
  const [paso, setPaso] = useState<Paso>(inicial);
  const [datos, setDatos] = useState(vacios);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");
  const pendiente = useRef(false);
  const procesado = useRef("");
  const recuperando = useRef(false);
  const montado = useRef(false);

  useEffect(() => {
    montado.current = true;
    return () => {
      montado.current = false;
      if (recuperando.current) descartarSesionTemporal();
    };
  }, []);

  useEffect(() => {
    if (fallo) setError(enlaceInvalido);
    if (!enlaces || !codigo || procesado.current === codigo) return;
    procesado.current = codigo;
    pendiente.current = true;
    setEnviando(true);
    setAviso("Validando el enlace…");
    setError("");
    const { auth } = enlaces;
    let sesionRecuperada: string | undefined;
    const {
      data: { subscription },
    } = auth.onAuthStateChange((evento, sesion) => {
      if (evento === "PASSWORD_RECOVERY")
        sesionRecuperada = sesion?.access_token;
    });

    void auth
      .exchangeCodeForSession(codigo)
      .then(({ data, error }) => {
        if (error || !data.session) throw new Error("Enlace inválido");
        if (!montado.current || procesado.current !== codigo) {
          descartarSesionTemporal();
          return;
        }
        setDatos({ ...vacios, correo: data.user.email ?? "" });
        if (sesionRecuperada === data.session.access_token) {
          recuperando.current = true;
          setPaso("cambiar");
          setAviso("");
        } else {
          descartarSesionTemporal();
          setPaso("ingreso");
          setAviso("Correo confirmado. Ya puedes iniciar sesión.");
        }
      })
      .catch(() => {
        setPaso("ingreso");
        setAviso("");
        setError(enlaceInvalido);
      })
      .finally(() => {
        subscription.unsubscribe();
        pendiente.current = false;
        setEnviando(false);
      });
  }, [codigo, fallo]);

  function irA(destino: Paso, texto = "") {
    if (recuperando.current) {
      recuperando.current = false;
      descartarSesionTemporal();
    }
    setDatos((prev) => ({ ...vacios, correo: prev.correo.trim() }));
    setError("");
    setAviso(texto);
    setPaso(destino);
  }

  function editar(campo: keyof Datos, valor: string) {
    setDatos((prev) => ({ ...prev, [campo]: valor }));
    setError("");
    setAviso("");
  }

  async function enviar() {
    if (!supabase || !enlaces || pendiente.current) return;
    const problema = validar(paso, datos);
    setError(problema);
    setAviso("");
    if (problema) return;

    pendiente.current = true;
    setEnviando(true);
    const email = datos.correo.trim();
    const password = datos.clave;
    const { auth } = enlaces;
    try {
      switch (paso) {
        case "ingreso": {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });
          if (error) throw error;
          if (!data.session) throw new Error("Sesión ausente");
          break;
        }
        case "registro": {
          const { data, error } = await auth.signUp({
            email,
            password,
            options: {
              data: { nombre: datos.nombre.trim() },
              emailRedirectTo: urlDeRetorno(),
            },
          });
          if (error) throw error;
          if (data.session) {
            descartarSesionTemporal();
            irA("ingreso", "Cuenta creada. Ya puedes iniciar sesión.");
          } else {
            irA("confirmar");
          }
          break;
        }
        case "confirmar": {
          const { error } = await auth.resend({
            type: "signup",
            email,
            options: { emailRedirectTo: urlDeRetorno() },
          });
          if (error) throw error;
          setAviso("Revisa tu correo y usa el mensaje más reciente.");
          break;
        }
        case "recuperar":
        case "espera": {
          const { error } = await auth.resetPasswordForEmail(email, {
            redirectTo: urlDeRetorno(),
          });
          if (error) throw error;
          irA(
            "espera",
            paso === "espera" ? "Revisa el mensaje más reciente." : "",
          );
          break;
        }
        case "cambiar": {
          if (!recuperando.current) {
            irA("recuperar", "Solicita otro enlace para continuar.");
            break;
          }
          const { error } = await auth.updateUser({ password });
          if (error) throw error;
          irA(
            "ingreso",
            "Actualizaste tu contraseña. Inicia sesión con la nueva.",
          );
          break;
        }
      }
    } catch (e) {
      if (
        paso === "ingreso" &&
        isAuthError(e) &&
        e.code === "email_not_confirmed"
      ) {
        irA("confirmar", mensajeError(e));
      } else {
        setError(mensajeError(e));
      }
    } finally {
      pendiente.current = false;
      setEnviando(false);
    }
  }

  return { paso, datos, enviando, error, aviso, irA, editar, enviar };
}
