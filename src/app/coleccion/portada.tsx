import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ProductoCard from "../../components/ProductoCard";
import { productosPortadaIds } from "../../data/colecciones";
import { productos } from "../../data/productos";

const productosColeccion = productosPortadaIds
  .map((id) => productos.find((producto) => producto.id === id))
  .filter(
    (producto): producto is (typeof productos)[number] =>
      producto !== undefined,
  );

export default function ColeccionPortada() {
  return (
    <SafeAreaView style={styles.pagina} edges={["top"]}>
      <FlatList
        data={productosColeccion}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={styles.fila}
        contentContainerStyle={styles.contenido}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.encabezado}>
            <Pressable onPress={() => router.back()}>
              <Text style={styles.volver}>VOLVER</Text>
            </Pressable>

            <Text style={styles.etiqueta}>HOODSTORE / COLECCION</Text>

            <Text style={styles.titulo}>TU CALLE.{"\n"}TUS REGLAS.</Text>

            <Text style={styles.descripcion}>
              Descubre las prendas de nuestra portada.
            </Text>
          </View>
        }
        renderItem={({ item }) => <ProductoCard producto={item} />}
        ListEmptyComponent={
          <Text>No hay productos disponibles en esta colección.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pagina: {
    flex: 1,
    backgroundColor: "#FAFAF8",
  },
  contenido: {
    paddingHorizontal: 18,
    paddingBottom: 32,
  },
  fila: {
    justifyContent: "space-between",
  },
  encabezado: {
    paddingTop: 16,
    paddingBottom: 28,
  },
  volver: {
    color: "#17181D",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 28,
  },
  etiqueta: {
    color: "#5666E9",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  titulo: {
    fontSize: 34,
    fontWeight: "900",
    color: "#17181D",
    lineHeight: 38,
    marginTop: 12,
  },
  descripcion: {
    fontSize: 14,
    color: "#777982",
    marginTop: 12,
  },
});
