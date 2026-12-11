import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HoodHeader() {
  const abrirNovedades = () => {
    router.push({
      pathname: "/(tabs)/explore",
      params: { categoria: "Todos", etiqueta: "NUEVO" },
    });
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.zona}>
      <View style={styles.contenedor}>
        <Pressable
          onPress={() => router.navigate("/(tabs)")}
          accessibilityRole="button"
          accessibilityLabel="Ir al inicio de HoodStore"
          style={styles.marca}
        >
          <Text style={styles.nombre} numberOfLines={1} adjustsFontSizeToFit>
            HOOD<Text style={styles.azul}>STORE.</Text>
          </Text>
          <Text style={styles.eslogan} numberOfLines={1} adjustsFontSizeToFit>
            STREETWEAR, SIN ETIQUETAS.
          </Text>
        </Pressable>

        <Pressable
          onPress={abrirNovedades}
          accessibilityRole="button"
          accessibilityLabel="Ver todas las prendas nuevas"
          style={({ pressed }) => [
            styles.novedades,
            pressed && styles.novedadesPulsado,
          ]}
        >
          <Text style={styles.novedadesEtiqueta}>NEW</Text>
          <Text style={styles.novedadesTitulo}>ARRIVALS</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  zona: { backgroundColor: "#FFFFFF" },
  contenedor: {
    height: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E7E7E9",
  },
  marca: { flex: 1, minWidth: 0, justifyContent: "center", marginRight: 14 },
  nombre: {
    color: "#17181D",
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: -1.1,
  },
  azul: { color: "#5666E9" },
  eslogan: {
    color: "#71717A",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
    marginTop: 3,
  },
  novedades: {
    width: 110,
    height: 43,
    justifyContent: "center",
    paddingHorizontal: 12,
    backgroundColor: "#F0F1FF",
    borderRadius: 10,
  },
  novedadesPulsado: {
    backgroundColor: "#E1E4FF",
    transform: [{ scale: 0.97 }],
  },
  novedadesEtiqueta: {
    fontSize: 9,
    letterSpacing: 1.7,
    fontWeight: "900",
    color: "#5666E9",
  },
  novedadesTitulo: {
    fontSize: 12,
    letterSpacing: 0.4,
    fontWeight: "900",
    color: "#17181D",
    marginTop: 1,
  },
});
