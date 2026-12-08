import { useRouter } from "expo-router";
import { useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Solo necesitamos estos datos del estado que proporciona Expo Router.
// Así evitamos depender de tipos de navegación adicionales.
type RutaTab = {
  key: string;
  name: string;
};

type HoodTabBarProps = {
  state: {
    index: number;
    routes: RutaTab[];
  };
};

type TabName = "index" | "explore" | "carrito";

const etiquetas: Record<TabName, string> = {
  index: "Inicio",
  explore: "Catálogo",
  carrito: "Carrito",
};

function esTabVisible(nombre: string): nombre is TabName {
  return nombre === "index" || nombre === "explore" || nombre === "carrito";
}

type BotonTabProps = {
  titulo: string;
  activo: boolean;
  onPress: () => void;
};

function BotonTab({ titulo, activo, onPress }: BotonTabProps) {
  const escala = useRef(new Animated.Value(1)).current;

  const animar = (valor: number) => {
    Animated.spring(escala, {
      toValue: valor,
      useNativeDriver: true,
      speed: 28,
      bounciness: 4,
    }).start();
  };

  return (
    <Animated.View
      style={[styles.espacioTab, { transform: [{ scale: escala }] }]}
    >
      <Pressable
        onPress={onPress}
        onPressIn={() => animar(0.95)}
        onPressOut={() => animar(1)}
        accessibilityRole="tab"
        accessibilityLabel={titulo}
        accessibilityState={{ selected: activo }}
        style={[styles.tab, activo && styles.tabActivo]}
      >
        <Text
          style={[styles.titulo, activo && styles.tituloActivo]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.85}
        >
          {titulo}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

export default function HoodTabBar({ state }: HoodTabBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const navegar = (nombre: TabName) => {
    switch (nombre) {
      case "index":
        router.navigate("/(tabs)");
        break;
      case "explore":
        router.navigate("/(tabs)/explore");
        break;
      case "carrito":
        router.navigate("/(tabs)/carrito");
        break;
    }
  };

  return (
    <View
      style={[styles.contenedor, { paddingBottom: Math.max(insets.bottom, 6) }]}
    >
      <View style={styles.barra}>
        {state.routes.map((ruta: RutaTab, indice: number) => {
          const nombre = ruta.name;
          if (!esTabVisible(nombre)) return null;

          const activo = state.index === indice;
          return (
            <BotonTab
              key={ruta.key}
              titulo={etiquetas[nombre]}
              activo={activo}
              onPress={() => {
                if (!activo) navegar(nombre);
              }}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: "#FAFAF8",
    paddingTop: 6,
    paddingHorizontal: 18,
  },
  barra: {
    flexDirection: "row",
    alignItems: "stretch",
    height: 52,
    padding: 4,
    borderRadius: 17,
    backgroundColor: "#17181D",
    shadowColor: "#101116",
    shadowOpacity: 0.16,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  espacioTab: {
    flex: 1,
    minWidth: 0,
  },
  tab: {
    flex: 1,
    minWidth: 0,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
    borderRadius: 13,
  },
  tabActivo: {
    backgroundColor: "#176BFF",
  },
  titulo: {
    color: "#D1D3DC",
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0.35,
    includeFontPadding: false,
  },
  tituloActivo: {
    color: "#FFFFFF",
    fontWeight: "900",
  },
});
