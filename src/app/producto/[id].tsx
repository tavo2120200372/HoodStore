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
import { productos } from "../../data/productos";

// Separar tallas cuando tienen formato MX|EU
const obtenerTallaVisual = (talla: string) => {
  const [principal, secundaria] = talla.split("|");

  return {
    principal: principal.trim(),
    secundaria: secundaria?.trim() || null,
  };
};

export default function DetalleProducto() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [tallaSeleccionada, setTallaSeleccionada] = useState<string | null>(
    null,
  );

  const [anchoDisponibleTallas, setAnchoDisponibleTallas] = useState(0);

  // Exactamente seis cuadros visibles; los restantes se desplazan.
  const separacionTallas = 5;
  const anchoBotonTalla =
    anchoDisponibleTallas > 0
      ? (anchoDisponibleTallas - separacionTallas * 5) / 6
      : 48;

  const { agregarProducto } = useCarrito();

  // Buscar el producto seleccionado
  const producto = productos.find((item) => item.id === id);

  // Restablecer la talla cuando cambia el producto
  useEffect(() => {
    setTallaSeleccionada(null);
  }, [id]);

  // Regresar a la pantalla anterior
  const volver = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)");
    }
  };

  // Mostrar aviso si el producto no existe
  if (!producto) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.vacio}>
          <Text style={styles.titulo}>Producto no encontrado</Text>

          <Pressable onPress={volver} accessibilityRole="button">
            <Text style={styles.volver}>Volver al catálogo</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // Agregar producto al carrito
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

  // Guía de tallas provisional
  const mostrarGuiaTallas = () => {
    Alert.alert(
      "Guía de tallas",
      "Próximamente podrás consultar las medidas correspondientes a cada talla.",
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      {/* Encabezado */}
      <View style={styles.header}>
        <Pressable
          onPress={volver}
          accessibilityRole="button"
          accessibilityLabel="Volver"
        >
          <Text style={styles.volver}>Volver</Text>
        </Pressable>

        <Text style={styles.headerTitulo}>HOODSTORE / PRODUCTO</Text>
      </View>

      {/* Contenido del producto */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contenido}
      >
        {/* Imagen principal */}
        <View
          style={[styles.contenedorImagen, { backgroundColor: producto.color }]}
        >
          <Image
            source={producto.imagen}
            style={styles.imagen}
            resizeMode="cover"
            accessibilityLabel={producto.nombre}
          />

          {/* Etiqueta del producto */}
          {producto.etiqueta && (
            <View style={styles.etiqueta}>
              <Text style={styles.etiquetaTexto}>{producto.etiqueta}</Text>
            </View>
          )}
        </View>

        {/* Información principal */}
        <View style={styles.informacion}>
          <Text style={styles.marca}>{producto.marca}</Text>

          <Text style={styles.titulo}>{producto.nombre}</Text>

          <Text style={styles.categoria}>{producto.categoria}</Text>

          {/* Selector de tallas: seis visibles y scroll cuando haya más */}
          {producto.tallas && producto.tallas.length > 0 && (
            <View style={styles.seccionTallas}>
              <Text style={styles.tituloTallas}>Selecciona Talla</Text>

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
                        { width: anchoBotonTalla },
                        seleccionada && styles.botonTallaActiva,
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel={`Seleccionar talla ${principal}${
                        secundaria ? `, ${secundaria}` : ""
                      }`}
                      accessibilityState={{ selected: seleccionada }}
                    >
                      <Text
                        style={styles.textoTallaPrincipal}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.7}
                      >
                        {principal}
                      </Text>

                      {secundaria && (
                        <Text
                          style={styles.textoTallaSecundario}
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
                  <Text style={styles.guiaTallasTexto}>Guía de tallas</Text>
                </Pressable>

                <Text style={styles.recomendacionTalla}>
                  Consulta las medidas antes de elegir
                </Text>
              </View>
            </View>
          )}

          {/* Separador */}
          <View style={styles.separador} />

          {/* Descripción */}
          <Text style={styles.seccionTitulo}>Acerca del producto</Text>

          <Text style={styles.descripcion}>{producto.descripcion}</Text>

          {/* Información adicional */}
          <View style={styles.detalles}>
            <View style={styles.detalleFila}>
              <Text style={styles.detalleLabel}>Marca</Text>

              <Text style={styles.detalleValor}>{producto.marca}</Text>
            </View>

            <View style={styles.detalleFila}>
              <Text style={styles.detalleLabel}>Categoría</Text>

              <Text style={styles.detalleValor}>{producto.categoria}</Text>
            </View>

            <View style={styles.detalleFila}>
              <Text style={styles.detalleLabel}>Referencia</Text>

              <Text style={styles.detalleValor}>MS-{producto.id}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Barra fija de compra */}
      <View style={styles.barraCompra}>
        <View style={styles.precioContenedor}>
          <Text style={styles.precioLabel}>PRECIO</Text>

          <Text style={styles.precio}>
            ${producto.precio.toLocaleString("es-MX")}
          </Text>

          <Text style={styles.moneda}>MXN</Text>
        </View>

        <Pressable
          style={styles.botonComprar}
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

// Estilos de la pantalla
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAF8",
  },

  // Encabezado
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

  // Contenido
  contenido: {
    paddingBottom: 35,
  },

  // Imagen del producto
  contenedorImagen: {
    width: "100%",
    aspectRatio: 1,
    position: "relative",
  },

  imagen: {
    width: "100%",
    height: "100%",
  },

  // Etiqueta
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

  // Información principal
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

  // Selector de tallas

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

  // Guía de tallas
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

  // Descripción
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

  // Detalles adicionales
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

  // Barra de compra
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

  // Producto no encontrado
  vacio: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    gap: 20,
  },
});
