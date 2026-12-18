import { router, useLocalSearchParams } from "expo-router";
import { ArrowLeft, Heart, ShoppingBag } from "lucide-react-native";
import { useEffect, useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useCarrito } from "../../context/CarritoContext";
import { useTema } from "../../context/ThemeContext";
import { productos } from "../../data/productos";

function separarTalla(talla: string) {
  const [principal, ...resto] = talla.split("|");

  return {
    principal: principal.trim(),
    secundaria: resto.join(" | ").trim(),
  };
}

function esTallaUnica(talla: string) {
  return /^(unitalla|talla única|talla unica|única|unica|one size|os)$/i.test(
    talla.trim(),
  );
}

function esProductoGorra(nombre: string) {
  return /\b(gorra|gorras|cap|snapback|trucker)\b/i.test(nombre);
}

function obtenerTallasDisponibles(
  categoria: string,
  nombre: string,
  tallas: string[] = [],
) {
  const esAccesorio = categoria.toLowerCase().includes("accesor");

  if (!esAccesorio) {
    return tallas;
  }

  if (!esProductoGorra(nombre)) {
    return ["Unitalla"];
  }

  const tallasGorra = tallas.filter((talla) =>
    /^(S\/M|M\/L|L\/XL|Unitalla)$/i.test(talla.trim()),
  );

  return tallasGorra.length > 0 ? tallasGorra : ["Unitalla"];
}

export default function DetalleProductoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { agregarProducto } = useCarrito();
  const { colores, oscuro } = useTema();
  const insets = useSafeAreaInsets();
  const { width: anchoPantalla } = useWindowDimensions();

  const producto = useMemo(
    () => productos.find((item) => item.id === String(id)),
    [id],
  );

  const [tallaSeleccionada, setTallaSeleccionada] = useState<string | null>(
    producto?.tallas?.[0] ?? null,
  );

  useEffect(() => {
    setTallaSeleccionada(producto?.tallas?.[0] ?? null);
  }, [producto?.id]);

  if (!producto) {
    return (
      <View style={[styles.estadoVacio, { backgroundColor: colores.fondo }]}>
        <Text style={[styles.estadoTitulo, { color: colores.texto }]}>
          Producto no encontrado
        </Text>

        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Volver"
          style={[styles.botonVolver, { backgroundColor: colores.azul }]}
        >
          <Text style={styles.botonVolverTexto}>Volver</Text>
        </Pressable>
      </View>
    );
  }

  const esAccesorio = producto.categoria.toLowerCase().includes("accesor");

  const esGorra = esAccesorio && esProductoGorra(producto.nombre);

  const tallas = obtenerTallasDisponibles(
    producto.categoria,
    producto.nombre,
    producto.tallas ?? [],
  );

  const mostrarSelector =
    tallas.length > 0 && (!esAccesorio || (esGorra && tallas.length > 1));

  const tallaActual = tallas.includes(tallaSeleccionada ?? "")
    ? tallaSeleccionada
    : tallas[0];

  const altoHero = Math.min(335, Math.max(265, anchoPantalla * 0.8));

  const manejarAgregar = () => {
    const tallaElegida = tallas.includes(tallaSeleccionada ?? "")
      ? tallaSeleccionada
      : tallas[0];

    const productoParaCarrito = esAccesorio
      ? { ...producto, tallas }
      : producto;

    agregarProducto(productoParaCarrito, tallaElegida ?? undefined);
  };

  const botonesTalla = tallas.map((talla) => {
    const { principal, secundaria } = separarTalla(talla);
    const seleccionada = tallaActual === talla;

    return (
      <Pressable
        key={talla}
        onPress={() => setTallaSeleccionada(talla)}
        accessibilityRole="button"
        accessibilityLabel={`Seleccionar talla ${talla.replace("|", " ")}`}
        accessibilityState={{ selected: seleccionada }}
        style={({ pressed }) => [
          styles.botonTalla,
          secundaria ? styles.botonTallaDoble : styles.botonTallaSimple,
          {
            backgroundColor: seleccionada ? colores.azul : colores.superficie,
            borderColor: seleccionada ? colores.azul : colores.borde,
          },
          pressed && styles.presionado,
        ]}
      >
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.75}
          style={[
            secundaria ? styles.tallaPrincipal : styles.tallaSimple,
            {
              color: seleccionada ? "#FFFFFF" : colores.texto,
            },
          ]}
        >
          {principal}
        </Text>

        {secundaria ? (
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
            style={[
              styles.tallaSecundaria,
              {
                color: seleccionada ? "#FFFFFF" : colores.textoSecundario,
              },
            ]}
          >
            {secundaria}
          </Text>
        ) : null}
      </Pressable>
    );
  });

  return (
    <View style={[styles.pagina, { backgroundColor: colores.fondo }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingBottom: 150 + insets.bottom,
        }}
      >
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Volver"
            style={({ pressed }) => [
              styles.botonHeader,
              {
                backgroundColor: colores.superficieElevada,
              },
              pressed && styles.presionado,
            ]}
          >
            <ArrowLeft size={20} color={colores.texto} />
          </Pressable>

          <Text style={[styles.headerTitulo, { color: colores.texto }]}>
            Producto
          </Text>

          <View
            style={[
              styles.botonHeader,
              {
                backgroundColor: colores.superficieElevada,
              },
            ]}
          >
            <Heart size={20} color={colores.texto} />
          </View>
        </View>

        <View
          style={[
            styles.hero,
            {
              height: altoHero,
              backgroundColor: oscuro ? "#191A20" : "#F1F1F3",
            },
          ]}
        >
          {producto.etiqueta ? (
            <View
              style={[
                styles.etiqueta,
                {
                  backgroundColor: colores.superficie,
                },
              ]}
            >
              <Text style={[styles.etiquetaTexto, { color: colores.texto }]}>
                {producto.etiqueta}
              </Text>
            </View>
          ) : null}

          <Image
            source={producto.imagen}
            style={styles.imagen}
            resizeMode="contain"
            accessibilityLabel={producto.nombre}
          />
        </View>

        <View
          style={[
            styles.panel,
            {
              backgroundColor: colores.superficie,
              borderColor: colores.borde,
            },
          ]}
        >
          <Text style={[styles.marca, { color: colores.azul }]}>
            {producto.marca}
          </Text>

          <Text style={[styles.nombre, { color: colores.texto }]}>
            {producto.nombre}
          </Text>

          <Text style={[styles.categoria, { color: colores.textoSecundario }]}>
            {producto.categoria}
          </Text>

          {tallas.length > 0 && (
            <View style={styles.seccionTallas}>
              <Text style={[styles.tituloSeccion, { color: colores.texto }]}>
                {mostrarSelector ? "Selecciona talla" : "Talla"}
              </Text>

              {mostrarSelector ? (
                tallas.length > 6 ? (
                  <ScrollView
                    horizontal
                    nestedScrollEnabled
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.tallasEnFila}
                  >
                    {botonesTalla}
                  </ScrollView>
                ) : (
                  <View style={[styles.tallasEnFila, styles.tallasConSalto]}>
                    {botonesTalla}
                  </View>
                )
              ) : (
                <View
                  style={[
                    styles.unitallaContenedor,
                    {
                      backgroundColor: colores.azulSuave,
                      borderColor: colores.azul,
                    },
                  ]}
                >
                  <Text style={[styles.unitallaTexto, { color: colores.azul }]}>
                    {tallas[0]}
                  </Text>
                </View>
              )}
            </View>
          )}

          <View style={styles.seccionDescripcion}>
            <Text style={[styles.tituloSeccion, { color: colores.texto }]}>
              Acerca del producto
            </Text>

            <Text
              style={[styles.descripcion, { color: colores.textoSecundario }]}
            >
              {producto.descripcion}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.barraInferior,
          {
            backgroundColor: colores.superficie,
            borderTopColor: colores.borde,
            paddingBottom: Math.max(12, insets.bottom),
          },
        ]}
      >
        <View style={styles.precioBloque}>
          <Text
            style={[styles.precioLabel, { color: colores.textoSecundario }]}
          >
            PRECIO
          </Text>

          <Text
            style={[styles.precio, { color: colores.texto }]}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            ${producto.precio.toLocaleString("es-MX")}
          </Text>

          <Text style={[styles.moneda, { color: colores.textoSecundario }]}>
            MXN
          </Text>
        </View>

        <Pressable
          onPress={manejarAgregar}
          accessibilityRole="button"
          accessibilityLabel="Agregar a mi bolsa"
          style={({ pressed }) => [
            styles.botonAgregar,
            {
              backgroundColor: oscuro ? colores.azul : "#11131A",
            },
            pressed && styles.presionado,
          ]}
        >
          <ShoppingBag size={18} color="#FFFFFF" />

          <Text
            style={styles.botonAgregarTexto}
            numberOfLines={2}
            adjustsFontSizeToFit
          >
            Agregar a mi bolsa
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pagina: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 12,
  },

  botonHeader: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitulo: {
    fontSize: 16,
    fontWeight: "800",
  },

  hero: {
    marginHorizontal: 18,
    padding: 16,
    borderRadius: 22,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  imagen: {
    width: "100%",
    height: "100%",
  },

  etiqueta: {
    position: "absolute",
    top: 14,
    left: 14,
    zIndex: 2,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },

  etiquetaTexto: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.9,
  },

  panel: {
    marginHorizontal: 18,
    marginTop: 14,
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 26,
    borderWidth: 1,
    borderRadius: 22,
  },

  marca: {
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1.8,
    textTransform: "uppercase",
  },

  nombre: {
    marginTop: 9,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: "900",
    letterSpacing: -0.6,
  },

  categoria: {
    marginTop: 7,
    fontSize: 14,
  },

  seccionTallas: {
    marginTop: 24,
  },

  unitallaContenedor: {
    alignSelf: "flex-start",
    marginTop: 12,
    minWidth: 76,
    height: 40,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  unitallaTexto: {
    fontSize: 13,
    fontWeight: "700",
  },

  tituloSeccion: {
    fontSize: 15,
    fontWeight: "800",
  },

  tallasEnFila: {
    flexDirection: "row",
    gap: 7,
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 3,
    paddingRight: 4,
  },

  tallasConSalto: {
    flexWrap: "wrap",
  },

  botonTalla: {
    borderWidth: 1.3,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },

  botonTallaSimple: {
    width: 49,
    height: 47,
  },

  botonTallaDoble: {
    width: 66,
    height: 57,
  },

  tallaSimple: {
    fontSize: 14,
    fontWeight: "800",
    textAlign: "center",
  },

  tallaPrincipal: {
    fontSize: 11,
    lineHeight: 15,
    fontWeight: "800",
    textAlign: "center",
  },

  tallaSecundaria: {
    fontSize: 10,
    lineHeight: 14,
    fontWeight: "600",
    textAlign: "center",
  },

  seccionDescripcion: {
    marginTop: 26,
  },

  descripcion: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 22,
  },

  barraInferior: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  precioBloque: {
    minWidth: 82,
    flexShrink: 1,
  },

  precioLabel: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.4,
  },

  precio: {
    marginTop: 4,
    fontSize: 25,
    fontWeight: "900",
  },

  moneda: {
    fontSize: 11,
    marginTop: 1,
  },

  botonAgregar: {
    flex: 1,
    minHeight: 55,
    paddingHorizontal: 10,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  botonAgregarTexto: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
    textAlign: "center",
    flexShrink: 1,
  },

  estadoVacio: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  estadoTitulo: {
    fontSize: 20,
    fontWeight: "800",
  },

  botonVolver: {
    marginTop: 15,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },

  botonVolverTexto: {
    color: "#FFFFFF",
    fontWeight: "800",
  },

  presionado: {
    opacity: 0.78,
  },
});
