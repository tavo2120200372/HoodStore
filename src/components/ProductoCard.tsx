import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import type { Producto } from "../data/productos";

type ProductoCardProps = {
  producto: Producto;
};

export default function ProductoCard({ producto }: ProductoCardProps) {
  return (
    <Pressable
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`Ver detalles de ${producto.nombre}`}
      onPress={() =>
        router.push({
          pathname: "/producto/[id]",
          params: { id: producto.id },
        })
      }
    >
      <View style={[styles.media, { backgroundColor: producto.color }]}>
        <Image
          source={producto.imagen}
          style={styles.imagen}
          resizeMode="contain"
          accessibilityLabel={producto.nombre}
        />

        {producto.etiqueta ? (
          <View style={styles.etiqueta}>
            <Text style={styles.etiquetaTexto}>{producto.etiqueta}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.info}>
        <Text style={styles.marca} numberOfLines={1}>
          {producto.marca}
        </Text>

        <Text style={styles.nombre} numberOfLines={2}>
          {producto.nombre}
        </Text>

        <Text style={styles.categoria} numberOfLines={1}>
          {producto.categoria}
        </Text>

        <Text style={styles.precio}>
          ${producto.precio.toLocaleString("es-MX")} MXN
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    marginBottom: 22,
  },
  media: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 14,
    overflow: "hidden",
    position: "relative",
  },
  imagen: {
    width: "100%",
    height: "100%",
  },
  etiqueta: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 5,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  etiquetaTexto: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
    color: "#17181D",
  },
  info: {
    paddingTop: 9,
  },
  marca: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
    color: "#5666E9",
    textTransform: "uppercase",
  },
  nombre: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
    color: "#16171B",
    marginTop: 3,
  },
  categoria: {
    fontSize: 11,
    color: "#85868D",
    marginTop: 3,
  },
  precio: {
    fontSize: 17,
    fontWeight: "800",
    color: "#15161A",
    marginTop: 6,
  },
});
