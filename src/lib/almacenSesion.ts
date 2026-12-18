import * as SecureStore from "expo-secure-store";

const opciones = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};
const limite = 1700;
type Indice = { version: string; cantidad: number };

async function leerIndice(clave: string): Promise<Indice | null> {
  const valor = await SecureStore.getItemAsync(clave);
  if (!valor) return null;
  const [version, partes] = valor.split(":");
  const cantidad = Number(partes);
  if (
    !/^[a-z0-9]+$/.test(version) ||
    !Number.isInteger(cantidad) ||
    cantidad < 1 ||
    cantidad > 512
  ) {
    return null;
  }
  return { version, cantidad };
}

function claves(clave: string, indice: Indice) {
  return Array.from(
    { length: indice.cantidad },
    (_, i) => `${clave}.${indice.version}.${i}`,
  );
}

async function limpiar(clave: string, indice: Indice | null) {
  if (!indice) return;
  await Promise.allSettled(
    claves(clave, indice).map((k) => SecureStore.deleteItemAsync(k)),
  );
}

let secuencia = 0;
let pendiente = Promise.resolve();

function enOrden<T>(tarea: () => Promise<T>) {
  const resultado = pendiente.then(tarea);
  pendiente = resultado.then(
    () => undefined,
    () => undefined,
  );
  return resultado;
}

// Dividir el valor evita superar el tamaño admitido por algunos llaveros de iOS.
// El índice se reemplaza al final para conservar la sesión si se interrumpe la escritura.
export const almacenSesion = {
  getItem(clave: string) {
    return enOrden(async () => {
      const indice = await leerIndice(clave);
      if (!indice) return null;
      const partes = await Promise.all(
        claves(clave, indice).map((k) => SecureStore.getItemAsync(k)),
      );
      if (partes.includes(null)) return null;
      try {
        return decodeURIComponent(partes.join(""));
      } catch {
        return null;
      }
    });
  },
  setItem(clave: string, valor: string) {
    return enOrden(async () => {
      const anterior = await leerIndice(clave);
      const texto = encodeURIComponent(valor);
      const nuevo = {
        version: Date.now().toString(36) + (++secuencia).toString(36),
        cantidad: Math.max(1, Math.ceil(texto.length / limite)),
      };
      if (nuevo.cantidad > 512)
        throw new Error("La sesión es demasiado grande.");
      try {
        const piezas = claves(clave, nuevo);
        for (const [i, k] of piezas.entries()) {
          await SecureStore.setItemAsync(
            k,
            texto.slice(i * limite, (i + 1) * limite),
            opciones,
          );
        }
        await SecureStore.setItemAsync(
          clave,
          `${nuevo.version}:${nuevo.cantidad}`,
          opciones,
        );
      } catch (error) {
        await limpiar(clave, nuevo);
        throw error;
      }
      await limpiar(clave, anterior);
    });
  },
  removeItem(clave: string) {
    return enOrden(async () => {
      const anterior = await leerIndice(clave);
      await SecureStore.deleteItemAsync(clave);
      await limpiar(clave, anterior);
    });
  },
};
