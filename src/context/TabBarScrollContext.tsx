import { useFocusEffect } from "expo-router";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { NativeScrollEvent, NativeSyntheticEvent } from "react-native";

type EventoScroll = NativeSyntheticEvent<NativeScrollEvent>;
type Direccion = "arriba" | "abajo" | null;

type ContextoTabBar = {
  oculta: boolean;
  setOculta: (valor: boolean) => void;
};

const TabBarScrollContext = createContext<ContextoTabBar | null>(null);

export function TabBarScrollProvider({ children }: { children: ReactNode }) {
  const [oculta, actualizarOculta] = useState(false);

  const setOculta = useCallback((valor: boolean) => {
    actualizarOculta((actual) => (actual === valor ? actual : valor));
  }, []);

  const valor = useMemo(() => ({ oculta, setOculta }), [oculta, setOculta]);

  return (
    <TabBarScrollContext.Provider value={valor}>
      {children}
    </TabBarScrollContext.Provider>
  );
}

export function useTabBarScroll() {
  const contexto = useContext(TabBarScrollContext);

  if (!contexto) {
    throw new Error("useTabBarScroll requiere TabBarScrollProvider");
  }

  return contexto;
}

export function useHideTabBarOnScroll() {
  const { setOculta } = useTabBarScroll();
  const activa = useRef(false);
  const arrastrando = useRef(false);
  const ultimoY = useRef(0);
  const inicioDireccion = useRef(0);
  const direccion = useRef<Direccion>(null);
  const barraOculta = useRef(false);

  const cambiarBarra = useCallback(
    (ocultar: boolean) => {
      if (barraOculta.current === ocultar) return;

      barraOculta.current = ocultar;
      setOculta(ocultar);
    },
    [setOculta],
  );

  useFocusEffect(
    useCallback(() => {
      activa.current = true;
      arrastrando.current = false;
      ultimoY.current = 0;
      inicioDireccion.current = 0;
      direccion.current = null;
      barraOculta.current = false;
      setOculta(false);

      return () => {
        activa.current = false;
        arrastrando.current = false;
      };
    }, [setOculta]),
  );

  const onScrollBeginDrag = useCallback((evento: EventoScroll) => {
    if (!activa.current) return;

    const y = Math.max(0, evento.nativeEvent.contentOffset.y);

    arrastrando.current = true;
    ultimoY.current = y;
    inicioDireccion.current = y;
    direccion.current = null;
  }, []);

  const onScrollEndDrag = useCallback(() => {
    arrastrando.current = false;
    direccion.current = null;
  }, []);

  const onScroll = useCallback(
    (evento: EventoScroll) => {
      if (!activa.current || !arrastrando.current) return;

      const { contentOffset, contentSize, layoutMeasurement } =
        evento.nativeEvent;

      const maximo = Math.max(0, contentSize.height - layoutMeasurement.height);

      const yReal = contentOffset.y;
      const y = Math.max(0, Math.min(yReal, maximo));

      if (maximo <= 1 || y <= 8) {
        cambiarBarra(false);
        ultimoY.current = y;
        inicioDireccion.current = y;
        direccion.current = null;
        return;
      }

      if (yReal < -2 || yReal > maximo + 2) return;

      const diferencia = y - ultimoY.current;

      if (Math.abs(diferencia) < 1) return;

      const nuevaDireccion: Direccion = diferencia > 0 ? "abajo" : "arriba";

      if (direccion.current !== nuevaDireccion) {
        direccion.current = nuevaDireccion;
        inicioDireccion.current = ultimoY.current;
      }

      ultimoY.current = y;

      const recorrido = Math.abs(y - inicioDireccion.current);

      if (nuevaDireccion === "abajo" && recorrido >= 26) {
        cambiarBarra(true);
      } else if (nuevaDireccion === "arriba" && recorrido >= 32) {
        cambiarBarra(false);
      }
    },
    [cambiarBarra],
  );

  return {
    scrollProps: {
      onScroll,
      onScrollBeginDrag,
      onScrollEndDrag,
      scrollEventThrottle: 16 as const,
    },
  };
}
