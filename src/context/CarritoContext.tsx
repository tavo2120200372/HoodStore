import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { productos, type Producto } from "../data/productos";

type ItemCarrito = {
  clave: string;
  producto: Producto;
  cantidad: number;
  talla?: string;
};

type ItemGuardado = {
  id: string;
  cantidad: number;
  talla?: string;
};

type CarritoContextType = {
  items: ItemCarrito[];
  agregarProducto: (producto: Producto, talla?: string) => void;
  aumentarCantidad: (clave: string) => void;
  disminuirCantidad: (clave: string) => void;
  eliminarProducto: (clave: string) => void;
  cantidadTotal: number;
  subtotal: number;
};

const STORAGE_KEY = "@modastore_carrito_v1";

const crearClave = (id: string, talla?: string) =>
  `${id}::${talla ?? "sin-talla"}`;

const CarritoContext = createContext<CarritoContextType | undefined>(undefined);

export function CarritoProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    let activo = true;

    const cargarCarrito = async () => {
      try {
        const datos = await AsyncStorage.getItem(STORAGE_KEY);

        if (!activo || !datos) return;

        const guardados: unknown = JSON.parse(datos);
        if (!Array.isArray(guardados)) return;

        const recuperados: ItemCarrito[] = [];

        for (const item of guardados as ItemGuardado[]) {
          if (
            typeof item?.id !== "string" ||
            !Number.isInteger(item.cantidad) ||
            item.cantidad < 1
          ) {
            continue;
          }

          const producto = productos.find((p) => p.id === item.id);

          if (!producto) continue;

          const talla = typeof item.talla === "string" ? item.talla : undefined;

          if (talla && !producto.tallas?.includes(talla)) {
            continue;
          }

          const clave = crearClave(producto.id, talla);

          if (recuperados.some((p) => p.clave === clave)) {
            continue;
          }

          recuperados.push({
            clave,
            producto,
            cantidad: item.cantidad,
            talla,
          });
        }

        if (activo) setItems(recuperados);
      } catch (error) {
        console.error("Error al cargar el carrito:", error);
      } finally {
        if (activo) setCargado(true);
      }
    };

    cargarCarrito();

    return () => {
      activo = false;
    };
  }, []);

  useEffect(() => {
    if (!cargado) return;

    const guardarCarrito = async () => {
      try {
        const datos: ItemGuardado[] = items.map((item) => ({
          id: item.producto.id,
          cantidad: item.cantidad,
          talla: item.talla,
        }));

        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
      } catch (error) {
        console.error("Error al guardar el carrito:", error);
      }
    };

    guardarCarrito();
  }, [items, cargado]);

  const agregarProducto = (producto: Producto, talla?: string) => {
    if (
      producto.tallas?.length &&
      (!talla || !producto.tallas.includes(talla))
    ) {
      return;
    }

    const tallaElegida = producto.tallas?.length ? talla : undefined;

    const clave = crearClave(producto.id, tallaElegida);

    setItems((actuales) => {
      const existe = actuales.find((item) => item.clave === clave);

      if (existe) {
        return actuales.map((item) =>
          item.clave === clave
            ? { ...item, cantidad: item.cantidad + 1 }
            : item,
        );
      }

      return [
        ...actuales,
        {
          clave,
          producto,
          cantidad: 1,
          talla: tallaElegida,
        },
      ];
    });
  };

  const aumentarCantidad = (clave: string) => {
    setItems((actuales) =>
      actuales.map((item) =>
        item.clave === clave ? { ...item, cantidad: item.cantidad + 1 } : item,
      ),
    );
  };

  const disminuirCantidad = (clave: string) => {
    setItems((actuales) =>
      actuales.map((item) =>
        item.clave === clave
          ? {
              ...item,
              cantidad: Math.max(1, item.cantidad - 1),
            }
          : item,
      ),
    );
  };

  const eliminarProducto = (clave: string) => {
    setItems((actuales) => actuales.filter((item) => item.clave !== clave));
  };

  const cantidadTotal = items.reduce((total, item) => total + item.cantidad, 0);

  const subtotal = items.reduce(
    (total, item) => total + item.producto.precio * item.cantidad,
    0,
  );

  return (
    <CarritoContext.Provider
      value={{
        items,
        agregarProducto,
        aumentarCantidad,
        disminuirCantidad,
        eliminarProducto,
        cantidadTotal,
        subtotal,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
}

export function useCarrito() {
  const context = useContext(CarritoContext);

  if (!context) {
    throw new Error("useCarrito debe utilizarse dentro de CarritoProvider");
  }

  return context;
}
