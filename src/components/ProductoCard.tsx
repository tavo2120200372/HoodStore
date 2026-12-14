import { router } from "expo-router";
import { Heart } from "lucide-react-native";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useFavoritos } from "../context/FavoritosContext";
import { useTema } from "../context/ThemeContext";
import type { Producto } from "../data/productos";

type ProductoCardProps = {
  producto: Producto;
};

export default function ProductoCard({ producto }: ProductoCardProps) {
  const { cargado, esFavorito, alternarFavorito } = useFavoritos();
  const { colores } = useTema();
  const seleccionado = esFavorito(producto.id);

  return (
    <View style={styles.card}>
      <Pressable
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
          <Text
            style={[styles.marca, { color: colores.azul }]}
            numberOfLines={1}
          >
            {producto.marca}
          </Text>
          <Text
            style={[styles.nombre, { color: colores.texto }]}
            numberOfLines={2}
          >
            {producto.nombre}
          </Text>
          <Text
            style={[styles.categoria, { color: colores.textoSecundario }]}
            numberOfLines={1}
          >
            {producto.categoria}
          </Text>
          <Text style={[styles.precio, { color: colores.texto }]}>
            ${producto.precio.toLocaleString("es-MX")} MXN
          </Text>
        </View>
      </Pressable>

      <Pressable
        disabled={!cargado}
        onPress={() => alternarFavorito(producto.id)}
        accessibilityRole="button"
        accessibilityLabel={`${seleccionado ? "Quitar" : "Agregar"} ${producto.nombre} ${seleccionado ? "de" : "a"} favoritos`}
        accessibilityState={{ selected: seleccionado, disabled: !cargado }}
        style={({ pressed }) => [
          styles.botonFavorito,
          pressed && styles.pulsado,
        ]}
        hitSlop={5}
      >
        <Heart
          size={20}
          color={seleccionado ? colores.azul : "#17181D"}
          fill={seleccionado ? colores.azul : "none"}
          strokeWidth={1.8}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: "48%", marginBottom: 22, position: "relative" },
  media: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 14,
    overflow: "hidden",
    position: "relative",
  },
  imagen: { width: "100%", height: "100%" },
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
  botonFavorito: {
    position: "absolute",
    right: 9,
    top: 9,
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.93)",
    borderRadius: 18,
    zIndex: 2,
  },
  pulsado: { opacity: 0.7, transform: [{ scale: 0.94 }] },
  info: { paddingTop: 9 },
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
  categoria: { fontSize: 11, color: "#85868D", marginTop: 3 },
  precio: {
    fontSize: 17,
    fontWeight: "800",
    color: "#15161A",
    marginTop: 6,
  },
});
