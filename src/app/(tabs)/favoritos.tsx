import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import ProductoCard from "../../components/ProductoCard";
import { useFavoritos } from "../../context/FavoritosContext";
import { useHideTabBarOnScroll } from "../../context/TabBarScrollContext";
import { useTema } from "../../context/ThemeContext";

export default function FavoritosScreen() {
  const { scrollProps } = useHideTabBarOnScroll();
  const { cargado, productosFavoritos } = useFavoritos();
  const { colores } = useTema();

  return (
    <View style={[styles.pagina, { backgroundColor: colores.fondo }]}>
      <FlatList
        {...scrollProps}
        data={productosFavoritos}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.fila}
        contentContainerStyle={styles.contenido}
        renderItem={({ item }) => <ProductoCard producto={item} />}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.cabecera}>
            <Text style={[styles.titulo, { color: colores.texto }]}>
              Tus favoritos.
            </Text>
            <Text
              style={[styles.descripcion, { color: colores.textoSecundario }]}
            >
              {productosFavoritos.length} prendas guardadas para tu próximo
              look.
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.vacio}>
            <Text style={[styles.vacioTitulo, { color: colores.texto }]}>
              {cargado ? "Aún no tienes favoritos." : "Cargando favoritos..."}
            </Text>
            {cargado && (
              <>
                <Text
                  style={[
                    styles.vacioTexto,
                    { color: colores.textoSecundario },
                  ]}
                >
                  Guarda las prendas que te gusten desde el catálogo.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.navigate("/(tabs)/explore")}
                  style={[styles.boton, { backgroundColor: colores.azul }]}
                >
                  <Text style={styles.botonTexto}>EXPLORAR PRODUCTOS</Text>
                </Pressable>
              </>
            )}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  pagina: { flex: 1, backgroundColor: "#FAFAF8" },
  contenido: { paddingHorizontal: 18, paddingBottom: 36, flexGrow: 1 },
  fila: { justifyContent: "space-between" },
  cabecera: { paddingTop: 16, paddingBottom: 22 },
  eyebrow: {
    color: "#5666E9",
    fontSize: 10,
    letterSpacing: 1.6,
    fontWeight: "900",
  },
  titulo: {
    fontSize: 31,
    letterSpacing: -1,
    fontWeight: "900",
    color: "#17181D",
    marginTop: 8,
  },
  descripcion: { marginTop: 5, color: "#777982", fontSize: 13 },
  vacio: { paddingTop: 65, alignItems: "center", paddingHorizontal: 14 },
  vacioTitulo: {
    fontSize: 19,
    fontWeight: "800",
    color: "#17181D",
    textAlign: "center",
  },
  vacioTexto: {
    fontSize: 13,
    color: "#777982",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 20,
  },
  boton: {
    backgroundColor: "#5666E9",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 24,
  },
  botonTexto: { color: "#FFFFFF", fontSize: 11, fontWeight: "900" },
});
