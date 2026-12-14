import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCarrito } from "../../context/CarritoContext";
import { useTema } from "../../context/ThemeContext";
import { productos } from "../../data/productos";

const obtenerTallaVisual = (talla: string) => {
  const [principal, secundaria] = talla.split("|");

  return {
    principal: principal.trim(),
    secundaria: secundaria?.trim() || null,
  };
};

export default function DetalleProducto() {
  const { colores, oscuro } = useTema();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [tallaSeleccionada, setTallaSeleccionada] = useState<string | null>(
    null,
  );

  const [anchoDisponibleTallas, setAnchoDisponibleTallas] = useState(0);

  const separacionTallas = 5;
  const anchoBotonTalla =
    anchoDisponibleTallas > 0
      ? (anchoDisponibleTallas - separacionTallas * 5) / 6
      : 48;

  const { agregarProducto } = useCarrito();

  const producto = productos.find((item) => item.id === id);

  useEffect(() => {
    setTallaSeleccionada(null);
  }, [id]);

  const volver = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)");
    }
  };

  if (!producto) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colores.fondo }]}
        edges={["top", "bottom"]}
      >
        <View style={styles.vacio}>
          <Text style={[styles.titulo, { color: colores.texto }]}>
            Producto no encontrado
          </Text>

          <Pressable onPress={volver} accessibilityRole="button">
            <Text style={[styles.volver, { color: colores.texto }]}>
              Volver al catálogo
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const manejarAgregarCarrito = () => {
    if (producto.tallas?.length && !tallaSeleccionada) {
      Alert.alert(
        "Selecciona una talla",
        "Debes elegir una talla antes de agregar este producto.",
      );
      return;
    }

    const tallaElegida = producto.tallas?.length
      ? (tallaSeleccionada ?? undefined)
      : undefined;

    agregarProducto(producto, tallaElegida);

    const tallaVisible = tallaElegida
      ? obtenerTallaVisual(tallaElegida).principal
      : null;

    Alert.alert(
      "Producto agregado",
      `${producto.nombre}${
        tallaVisible ? ` - Talla ${tallaVisible}` : ""
      } se agregó al carrito correctamente.`,
    );
  };

  const mostrarGuiaTallas = () => {
    Alert.alert(
      "Guía de tallas",
      "Próximamente podrás consultar las medidas correspondientes a cada talla.",
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colores.fondo }]}
      edges={["top", "bottom"]}
    >
      <View style={[styles.header, { backgroundColor: colores.fondo }]}>
        <Pressable
          onPress={volver}
          accessibilityRole="button"
          accessibilityLabel="Volver"
        >
          <Text style={[styles.volver, { color: colores.texto }]}>Volver</Text>
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contenido}
      >
        <View
          style={[styles.contenedorImagen, { backgroundColor: producto.color }]}
        >
          <Image
            source={producto.imagen}
            style={styles.imagen}
            resizeMode="cover"
            accessibilityLabel={producto.nombre}
          />

          {producto.etiqueta && (
            <View style={styles.etiqueta}>
              <Text style={styles.etiquetaTexto}>{producto.etiqueta}</Text>
            </View>
          )}
        </View>

        <View style={styles.informacion}>
          <Text style={[styles.marca, { color: colores.azul }]}>
            {producto.marca}
          </Text>

          <Text style={[styles.titulo, { color: colores.texto }]}>
            {producto.nombre}
          </Text>

          <Text style={[styles.categoria, { color: colores.textoSecundario }]}>
            {producto.categoria}
          </Text>

          {producto.tallas && producto.tallas.length > 0 && (
            <View style={styles.seccionTallas}>
              <Text style={[styles.tituloTallas, { color: colores.texto }]}>
                Selecciona Talla
              </Text>

              <ScrollView
                horizontal
                nestedScrollEnabled
                scrollEnabled={producto.tallas.length > 6}
                showsHorizontalScrollIndicator={false}
                style={styles.desplazamientoTallas}
                contentContainerStyle={styles.listaTallas}
                onLayout={(event) => {
                  const ancho = event.nativeEvent.layout.width;
                  setAnchoDisponibleTallas(ancho);
                }}
              >
                {producto.tallas.map((talla) => {
                  const seleccionada = tallaSeleccionada === talla;
                  const { principal, secundaria } = obtenerTallaVisual(talla);

                  return (
                    <Pressable
                      key={talla}
                      onPress={() => setTallaSeleccionada(talla)}
                      style={[
                        styles.botonTalla,
                        {
                          width: anchoBotonTalla,
                          backgroundColor: colores.superficie,
                          borderColor: colores.borde,
                        },
                        seleccionada && [
                          styles.botonTallaActiva,
                          {
                            backgroundColor: colores.azulSuave,
                            borderColor: colores.azul,
                          },
                        ],
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel={`Seleccionar talla ${principal}${
                        secundaria ? `, ${secundaria}` : ""
                      }`}
                      accessibilityState={{ selected: seleccionada }}
                    >
                      <Text
                        style={[
                          styles.textoTallaPrincipal,
                          { color: colores.texto },
                        ]}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.7}
                      >
                        {principal}
                      </Text>

                      {secundaria && (
                        <Text
                          style={[
                            styles.textoTallaSecundario,
                            { color: colores.textoSecundario },
                          ]}
                          numberOfLines={1}
                          adjustsFontSizeToFit
                          minimumFontScale={0.75}
                        >
                          {secundaria}
                        </Text>
                      )}
                    </Pressable>
                  );
                })}
              </ScrollView>

              <View style={styles.filaGuiaTallas}>
                <Pressable
                  onPress={mostrarGuiaTallas}
                  accessibilityRole="button"
                >
                  <Text
                    style={[styles.guiaTallasTexto, { color: colores.azul }]}
                  >
                    Guía de tallas
                  </Text>
                </Pressable>

                <Text
                  style={[
                    styles.recomendacionTalla,
                    { color: colores.textoSecundario },
                  ]}
                >
                  Consulta las medidas antes de elegir
                </Text>
              </View>
            </View>
          )}

          <View
            style={[styles.separador, { backgroundColor: colores.borde }]}
          />

          <Text style={[styles.seccionTitulo, { color: colores.texto }]}>
            Acerca del producto
          </Text>

          <Text
            style={[styles.descripcion, { color: colores.textoSecundario }]}
          >
            {producto.descripcion}
          </Text>

          <View style={[styles.detalles, { borderTopColor: colores.borde }]}>
            <View
              style={[styles.detalleFila, { borderBottomColor: colores.borde }]}
            >
              <Text
                style={[
                  styles.detalleLabel,
                  { color: colores.textoSecundario },
                ]}
              >
                Marca
              </Text>

              <Text style={[styles.detalleValor, { color: colores.texto }]}>
                {producto.marca}
              </Text>
            </View>

            <View
              style={[styles.detalleFila, { borderBottomColor: colores.borde }]}
            >
              <Text
                style={[
                  styles.detalleLabel,
                  { color: colores.textoSecundario },
                ]}
              >
                Categoría
              </Text>

              <Text style={[styles.detalleValor, { color: colores.texto }]}>
                {producto.categoria}
              </Text>
            </View>

            <View
              style={[styles.detalleFila, { borderBottomColor: colores.borde }]}
            >
              <Text
                style={[
                  styles.detalleLabel,
                  { color: colores.textoSecundario },
                ]}
              >
                Referencia
              </Text>

              <Text style={[styles.detalleValor, { color: colores.texto }]}>
                MS-{producto.id}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.barraCompra,
          {
            backgroundColor: colores.superficie,
            borderTopColor: colores.borde,
          },
        ]}
      >
        <View style={styles.precioContenedor}>
          <Text
            style={[styles.precioLabel, { color: colores.textoSecundario }]}
          >
            PRECIO
          </Text>

          <Text style={[styles.precio, { color: colores.texto }]}>
            ${producto.precio.toLocaleString("es-MX")}
          </Text>

          <Text style={[styles.moneda, { color: colores.textoSecundario }]}>
            MXN
          </Text>
        </View>

        <Pressable
          style={[
            styles.botonComprar,
            { backgroundColor: oscuro ? "#5666E9" : "#17181D" },
          ]}
          onPress={manejarAgregarCarrito}
          accessibilityRole="button"
          accessibilityLabel="Agregar al carrito"
        >
          <Text style={styles.botonTexto}>Agregar al carrito</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAF8",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 18,
  },

  volver: {
    fontSize: 15,
    fontWeight: "700",
    color: "#17181D",
  },

  headerTitulo: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
    color: "#777982",
  },

  contenido: {
    paddingBottom: 35,
  },

  contenedorImagen: {
    width: "100%",
    aspectRatio: 1,
    position: "relative",
  },

  imagen: {
    width: "100%",
    height: "100%",
  },

  etiqueta: {
    position: "absolute",
    top: 20,
    left: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  etiquetaTexto: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
    color: "#17181D",
  },

  informacion: {
    paddingHorizontal: 22,
    paddingTop: 28,
  },

  marca: {
    fontSize: 12,
    fontWeight: "800",
    color: "#5666E9",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },

  titulo: {
    fontSize: 30,
    fontWeight: "900",
    color: "#17181D",
    marginTop: 10,
    letterSpacing: -0.8,
  },

  categoria: {
    fontSize: 14,
    color: "#85868D",
    marginTop: 10,
  },

  seccionTallas: {
    marginTop: 25,
  },

  tituloTallas: {
    fontSize: 15,
    fontWeight: "600",
    color: "#17181D",
    marginBottom: 12,
  },

  desplazamientoTallas: {
    width: "100%",
  },

  listaTallas: {
    flexDirection: "row",
    gap: 5,
    paddingVertical: 3,
  },

  botonTalla: {
    height: 54,
    paddingHorizontal: 1,
    borderWidth: 1.5,
    borderColor: "#C6C6C9",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  botonTallaActiva: {
    borderColor: "#3B82F6",
    borderWidth: 2,
    backgroundColor: "#F4F8FF",
  },

  textoTallaPrincipal: {
    fontSize: 12,
    fontWeight: "500",
    color: "#17181D",
    textAlign: "center",
  },

  textoTallaSecundario: {
    fontSize: 11,
    color: "#858585",
    marginTop: 3,
    textAlign: "center",
  },

  filaGuiaTallas: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },

  guiaTallasTexto: {
    fontSize: 14,
    fontWeight: "700",
    color: "#3B82F6",
  },

  recomendacionTalla: {
    flex: 1,
    textAlign: "right",
    fontSize: 12,
    color: "#777982",
  },

  separador: {
    height: 1,
    backgroundColor: "#E5E5E8",
    marginVertical: 28,
  },

  seccionTitulo: {
    fontSize: 19,
    fontWeight: "800",
    color: "#17181D",
  },

  descripcion: {
    fontSize: 15,
    lineHeight: 25,
    color: "#666872",
    marginTop: 12,
  },

  detalles: {
    marginTop: 30,
    borderTopWidth: 1,
    borderTopColor: "#E5E5E8",
  },

  detalleFila: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E8",
  },

  detalleLabel: {
    fontSize: 14,
    color: "#85868D",
  },

  detalleValor: {
    fontSize: 14,
    fontWeight: "600",
    color: "#17181D",
    textAlign: "right",
    flexShrink: 1,
  },

  barraCompra: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E8E8E8",
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 15,
  },

  precioContenedor: {
    flexShrink: 1,
  },

  precioLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: "#888888",
    letterSpacing: 1,
  },

  precio: {
    fontSize: 23,
    fontWeight: "900",
    color: "#17181D",
    marginTop: 3,
  },

  moneda: {
    fontSize: 10,
    color: "#777982",
  },

  botonComprar: {
    flex: 1,
    maxWidth: 215,
    backgroundColor: "#17181D",
    paddingVertical: 18,
    borderRadius: 8,
    alignItems: "center",
  },

  botonTexto: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
    textAlign: "center",
  },

  vacio: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    gap: 20,
  },
});
