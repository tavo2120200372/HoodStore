import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useColorScheme } from "react-native";

export type ModoTema = "claro" | "oscuro" | "sistema";
type TemaActivo = "claro" | "oscuro";

type Paleta = {
  fondo: string;
  superficie: string;
  superficieElevada: string;
  texto: string;
  textoSecundario: string;
  borde: string;
  azul: string;
  azulSuave: string;
  presionado: string;
  sombra: string;
};

const CLAVE_TEMA = "@hoodstore_tema_v1";

const PALETAS: Record<TemaActivo, Paleta> = {
  claro: {
    fondo: "#FAFAF8",
    superficie: "#FFFFFF",
    superficieElevada: "#F7F6F2",
    texto: "#17181D",
    textoSecundario: "#71717A",
    borde: "#E9E9E7",
    azul: "#5666E9",
    azulSuave: "#ECEEF9",
    presionado: "#ECEEF9",
    sombra: "#A3A6B6",
  },
  oscuro: {
    fondo: "#101115",
    superficie: "#1C1D23",
    superficieElevada: "#242630",
    texto: "#F7F7F9",
    textoSecundario: "#A2A4AF",
    borde: "#343641",
    azul: "#8791FF",
    azulSuave: "#292C41",
    presionado: "#2F334A",
    sombra: "#000000",
  },
};

type ValorTema = {
  modo: ModoTema;
  modoActivo: TemaActivo;
  oscuro: boolean;
  colores: Paleta;
  cargado: boolean;
  cambiarModo: (modo: ModoTema) => void;
};

const TemaContexto = createContext<ValorTema | null>(null);

export function TemaProvider({ children }: { children: ReactNode }) {
  const sistema = useColorScheme();
  const [modo, setModo] = useState<ModoTema>("sistema");
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    let activo = true;

    const recuperarTema = async () => {
      try {
        const guardado = await AsyncStorage.getItem(CLAVE_TEMA);
        if (
          activo &&
          (guardado === "claro" ||
            guardado === "oscuro" ||
            guardado === "sistema")
        ) {
          setModo(guardado);
        }
      } catch {
      } finally {
        if (activo) setCargado(true);
      }
    };

    void recuperarTema();
    return () => {
      activo = false;
    };
  }, []);

  const cambiarModo = useCallback((nuevoModo: ModoTema) => {
    setModo(nuevoModo);
    void AsyncStorage.setItem(CLAVE_TEMA, nuevoModo).catch(() => {});
  }, []);

  const modoActivo: TemaActivo =
    modo === "sistema" ? (sistema === "dark" ? "oscuro" : "claro") : modo;

  const valor = useMemo<ValorTema>(
    () => ({
      modo,
      modoActivo,
      oscuro: modoActivo === "oscuro",
      colores: PALETAS[modoActivo],
      cargado,
      cambiarModo,
    }),
    [modo, modoActivo, cargado, cambiarModo],
  );

  return <TemaContexto.Provider value={valor}>{children}</TemaContexto.Provider>;
}

export function useTema() {
  const contexto = useContext(TemaContexto);
  if (!contexto) {
    throw new Error("useTema debe utilizarse dentro de TemaProvider");
  }
  return contexto;
}
