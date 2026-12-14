import { router } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTema } from "../context/ThemeContext";

export default function HoodHeader() {
  const { width } = useWindowDimensions();
  const { colores, oscuro } = useTema();
  const compacto = width < 375;

  const abrirNovedades = () => {
    router.push({
      pathname: "/(tabs)/explore",
      params: { categoria: "Todos", etiqueta: "NUEVO" },
    });
  };

  return (
    <SafeAreaView edges={["top"]} style={{ backgroundColor: colores.fondo }}>
      <View
        style={[
          styles.contenedor,
          compacto && styles.contenedorCompacto,
          { backgroundColor: colores.fondo, borderBottomColor: colores.borde },
        ]}
      >
        <Pressable
          onPress={() => router.navigate("/(tabs)")}
          accessibilityRole="button"
          accessibilityLabel="Ir al inicio de HoodStore"
          style={styles.marca}
        >
          <Text
            style={[
              styles.nombre,
              compacto && styles.nombreCompacto,
              { color: colores.texto },
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            HOOD<Text style={{ color: colores.azul }}>STORE.</Text>
          </Text>
          <Text
            style={[
              styles.eslogan,
              compacto && styles.esloganCompacto,
              { color: colores.textoSecundario },
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            STREETWEAR, SIN ETIQUETAS.
          </Text>
        </Pressable>

        <View
          style={[
            styles.relieve,
            compacto && styles.relieveCompacto,
            {
              backgroundColor: colores.fondo,
              shadowColor: colores.sombra,
              shadowOpacity: oscuro ? 0.35 : 0.28,
              elevation: oscuro ? 2 : 3,
            },
          ]}
        >
          <Pressable
            onPress={abrirNovedades}
            accessibilityRole="button"
            accessibilityLabel="Lo más nuevo: ver prendas nuevas"
            accessibilityHint="Abre el catálogo de productos con etiqueta NUEVO"
            style={({ pressed }) => [
              styles.novedades,
              {
                backgroundColor: pressed ? colores.presionado : colores.fondo,
                borderColor: oscuro ? colores.borde : "#FFFFFF",
              },
              pressed && styles.novedadesPulsado,
            ]}
          >
            <View
              pointerEvents="none"
              style={[styles.acentoLateral, { backgroundColor: colores.azul }]}
            />
            <View pointerEvents="none" style={styles.contenidoNovedades}>
              <Text
                style={[styles.novedadesEtiqueta, { color: colores.azul }]}
                numberOfLines={1}
              >
                DESCUBRE
              </Text>
              <Text
                style={[styles.novedadesTexto, { color: colores.texto }]}
                numberOfLines={1}
              >
                LO MÁS
              </Text>
              <Text
                style={[styles.novedadesTitulo, { color: colores.azul }]}
                numberOfLines={1}
              >
                NUEVO
              </Text>
            </View>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    height: 68,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  contenedorCompacto: { paddingHorizontal: 12 },
  marca: {
    flex: 1,
    minWidth: 0,
    marginRight: 10,
    justifyContent: "center",
  },
  nombre: {
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: -1.1,
  },
  nombreCompacto: { fontSize: 20 },
  eslogan: {
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.9,
    marginTop: 3,
  },
  esloganCompacto: { fontSize: 7.2 },
  relieve: {
    width: 116,
    height: 52,
    borderRadius: 14,
    shadowOffset: { width: 3, height: 4 },
    shadowRadius: 6,
  },
  relieveCompacto: { width: 108, height: 50 },
  novedades: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: "center",
  },
  novedadesPulsado: { transform: [{ scale: 0.97 }] },
  acentoLateral: {
    position: "absolute",
    left: 9,
    top: 8,
    bottom: 8,
    width: 3,
    borderRadius: 3,
  },
  contenidoNovedades: {
    paddingLeft: 21,
    paddingRight: 5,
    justifyContent: "center",
  },
  novedadesEtiqueta: {
    fontSize: 7,
    lineHeight: 9,
    fontWeight: "900",
    letterSpacing: 1,
    includeFontPadding: false,
  },
  novedadesTexto: {
    fontSize: 11,
    lineHeight: 13,
    fontWeight: "900",
    includeFontPadding: false,
  },
  novedadesTitulo: {
    fontSize: 15,
    lineHeight: 17,
    fontWeight: "900",
    letterSpacing: -0.2,
    includeFontPadding: false,
  },
});
