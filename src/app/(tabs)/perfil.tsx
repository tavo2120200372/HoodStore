import { router } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import HoodThemeSelector from "../../components/HoodThemeSelector";
import { useFavoritos } from "../../context/FavoritosContext";
import { useTema } from "../../context/ThemeContext";

export default function PerfilScreen() {
  const { productosFavoritos, cargado } = useFavoritos();
  const { colores, oscuro } = useTema();
  const cantidad = productosFavoritos.length;

  return (
    <ScrollView
      style={[styles.pagina, { backgroundColor: colores.fondo }]}
      contentContainerStyle={styles.contenido}
    >
      <Text style={[styles.titulo, { color: colores.texto }]}>Mi perfil</Text>
      <View
        style={[
          styles.panel,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.panelTitulo, { color: colores.texto }]}>
          MIS FAVORITOS
        </Text>
        <Text style={[styles.numero, { color: colores.azul }]}>
          {cargado ? cantidad : "..."}
        </Text>
        <Text
          style={[styles.panelDescripcion, { color: colores.textoSecundario }]}
        >
          {cantidad === 1
            ? "Prenda guardada en este dispositivo."
            : "Prendas guardadas en este dispositivo."}
        </Text>

        {productosFavoritos.length > 0 && (
          <View style={styles.miniaturas}>
            {productosFavoritos.slice(0, 3).map((producto) => (
              <Pressable
                key={producto.id}
                onPress={() =>
                  router.push({
                    pathname: "/producto/[id]",
                    params: { id: producto.id },
                  })
                }
                accessibilityRole="button"
                accessibilityLabel={`Ver ${producto.nombre}`}
                style={[
                  styles.miniaturaContenedor,
                  { backgroundColor: colores.superficieElevada },
                ]}
              >
                <Image
                  source={producto.imagen}
                  style={styles.miniatura}
                  resizeMode="contain"
                />
              </Pressable>
            ))}
          </View>
        )}

        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate("/(tabs)/favoritos")}
          style={({ pressed }) => [
            styles.boton,
            { backgroundColor: oscuro ? colores.azul : "#17181D" },
            pressed && styles.botonPulsado,
          ]}
        >
          <Text style={styles.botonTexto}>VER MIS FAVORITOS</Text>
        </Pressable>
      </View>
      <View style={[styles.apariencia, { borderColor: colores.borde }]}>
        <HoodThemeSelector />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pagina: { flex: 1, backgroundColor: "#FAFAF8" },
  contenido: { paddingHorizontal: 18, paddingTop: 17, paddingBottom: 45 },
  apariencia: {
    borderRadius: 16,
    borderWidth: 1,
    marginTop: 18,
    overflow: "hidden",
  },
  titulo: {
    marginTop: 8,
    color: "#17181D",
    fontSize: 31,
    fontWeight: "900",
    letterSpacing: -1,
  },
  panel: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 22,
    marginTop: 28,
    borderWidth: 1,
    borderColor: "#E9E9EE",
  },
  panelTitulo: {
    color: "#17181D",
    fontWeight: "900",
    letterSpacing: 1,
    fontSize: 11,
  },
  numero: { color: "#5666E9", fontWeight: "900", fontSize: 44, marginTop: 8 },
  panelDescripcion: { fontSize: 13, color: "#757680", marginTop: 2 },
  miniaturas: { flexDirection: "row", gap: 10, marginTop: 17 },
  miniaturaContenedor: {
    width: 78,
    height: 78,
    borderRadius: 10,
    backgroundColor: "#F3F3F5",
    overflow: "hidden",
  },
  miniatura: { width: "100%", height: "100%" },
  boton: {
    alignItems: "center",
    marginTop: 20,
    paddingVertical: 13,
    backgroundColor: "#17181D",
    borderRadius: 10,
  },
  botonPulsado: { opacity: 0.8 },
  botonTexto: {
    color: "#FFFFFF",
    fontWeight: "900",
    letterSpacing: 0.6,
    fontSize: 11,
  },
});
