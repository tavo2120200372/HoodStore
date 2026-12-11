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
import { productos, type Producto } from "../data/productos";

const CLAVE_FAVORITOS = "@hoodstore_favoritos_v1";

type FavoritosContextType = {
  cargado: boolean;
  favoritosIds: string[];
  productosFavoritos: Producto[];
  esFavorito: (id: string) => boolean;
  alternarFavorito: (id: string) => void;
};

const FavoritosContext = createContext<FavoritosContextType | null>(null);

export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [favoritosIds, setFavoritosIds] = useState<string[]>([]);
  const [cargado, setCargado] = useState(false);

  // Recupera los identificadores guardados al iniciar la aplicación.
  useEffect(() => {
    let activo = true;
    async function cargarFavoritos() {
      try {
        const contenido = await AsyncStorage.getItem(CLAVE_FAVORITOS);
        const datos: unknown = contenido ? JSON.parse(contenido) : [];
        if (activo && Array.isArray(datos)) {
          const ids = datos.filter(
            (valor): valor is string =>
              typeof valor === "string" && productos.some((p) => p.id === valor),
          );
          setFavoritosIds([...new Set(ids)]);
        }
      } catch (error) {
        console.error("No se pudieron recuperar los favoritos:", error);
      } finally {
        if (activo) setCargado(true);
      }
    }
    cargarFavoritos();
    return () => {
      activo = false;
    };
  }, []);

  // Persiste la lista únicamente después de recuperarla del almacenamiento.
  useEffect(() => {
    if (!cargado) return;
    AsyncStorage.setItem(CLAVE_FAVORITOS, JSON.stringify(favoritosIds)).catch(
      (error) => console.error("No se pudieron guardar los favoritos:", error),
    );
  }, [cargado, favoritosIds]);

  const alternarFavorito = useCallback(
    (id: string) => {
      if (!cargado) return;
      setFavoritosIds((anteriores) =>
        anteriores.includes(id)
          ? anteriores.filter((actual) => actual !== id)
          : [...anteriores, id],
      );
    },
    [cargado],
  );

  const esFavorito = useCallback(
    (id: string) => favoritosIds.includes(id),
    [favoritosIds],
  );

  const productosFavoritos = useMemo(
    () => favoritosIds.flatMap((id) => {
      const producto = productos.find((p) => p.id === id);
      return producto ? [producto] : [];
    }),
    [favoritosIds],
  );

  return (
    <FavoritosContext.Provider
      value={{
        cargado,
        favoritosIds,
        productosFavoritos,
        esFavorito,
        alternarFavorito,
      }}
    >
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritos() {
  const contexto = useContext(FavoritosContext);
  if (!contexto) {
    throw new Error("useFavoritos debe utilizarse dentro de FavoritosProvider");
  }
  return contexto;
}
