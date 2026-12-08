import { router } from "expo-router";
import { useState } from "react";

import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HoodBannerButton from "../../components/HoodBannerButton";
import HoodExploreCategories from "../../components/HoodExploreCategories";
import HoodFooter from "../../components/HoodFooter";
import HoodSneakerCampaign from "../../components/HoodSneakerCampaign";
import ProductoCard from "../../components/ProductoCard";
import { categorias, productos } from "../../data/productos";

// Conservamos el mismo catálogo y las mismas tarjetas del proyecto.
const destacados = productos.filter((producto) => producto.destacado);
const seleccion = (destacados.length > 0 ? destacados : productos).slice(0, 8);

// Poster editorial sin botón: el CTA se renderiza con un componente reutilizable.
const heroBanner = require("../../../assets/images/banners/hoodstore_banner_sin_boton.jpg");

export default function HomeScreen() {
  const { width: anchoPantalla, height: altoVentana } = useWindowDimensions();
  const [altoLista, setAltoLista] = useState(0);

  // El encabezado de HoodStore se dibuja en (tabs)/_layout.tsx.
  // Esta pantalla usa solamente el espacio restante para el póster.
  const altoVisible = altoLista || Math.max(1, altoVentana - 80);
  const altoMaximoHero = Math.max(1, altoVisible - 14);
  const proporcionHero = 941 / 1672;
  const anchoHero = Math.min(anchoPantalla, altoMaximoHero * proporcionHero);
  const altoHero = anchoHero / proporcionHero;

  const abrirCatalogo = (categoria?: string) => {
    router.push({
      pathname: "/(tabs)/explore",
      params: categoria ? { categoria } : {},
    });
  };

  return (
    <SafeAreaView style={styles.pagina} edges={[]}>
      <FlatList
        data={seleccion}
        numColumns={2}
        keyExtractor={(producto) => producto.id}
        columnWrapperStyle={styles.filaProductos}
        contentContainerStyle={styles.contenido}
        showsVerticalScrollIndicator={false}
        onLayout={(event) => {
          const alto = event.nativeEvent.layout.height;
          setAltoLista((anterior) =>
            Math.abs(anterior - alto) > 1 ? alto : anterior,
          );
        }}
        renderItem={({ item }) => <ProductoCard producto={item} />}
        ListHeaderComponent={
          <View>
            {/* 01. El encabezado global ya contiene el logotipo y el menú. */}
            {/* 02. Imagen completa y botón real encima de la misma. */}
            <View
              style={[styles.hero, { width: anchoPantalla, height: altoHero }]}
            >
              <View style={{ width: anchoHero, height: altoHero }}>
                <Image
                  source={heroBanner}
                  style={{ width: anchoHero, height: altoHero }}
                  resizeMode="contain"
                  accessible={false}
                />
                <View style={styles.heroBotonContenedor}>
                  <HoodBannerButton
                    label="DESCUBRIR"
                    onPress={() => router.push("/coleccion/portada")}
                  />
                </View>
              </View>
            </View>

            {/* Colecciones editoriales: carrusel con categorías clicables. */}
            <HoodExploreCategories
              categorias={categorias.filter(
                (categoria) => categoria !== "Todos",
              )}
              productos={productos}
              onSelect={abrirCatalogo}
              onViewAll={() => abrirCatalogo()}
            />

            {/* 04. Campaña de sneakers: composición y botón hechos con código */}
            <HoodSneakerCampaign onPress={() => abrirCatalogo("Sneakers")} />

            {/* 05. Productos destacados: conserva ProductoCard y su navegación */}
            <View
              style={[styles.encabezadoSeccion, styles.encabezadoDestacados]}
            >
              <View style={styles.destacadosTituloFila}>
                <View style={styles.destacadosTituloGrupo}>
                  <Text style={styles.tituloSeccion}>La selección.</Text>
                  <Text style={styles.subtituloSeccion}>
                    Favoritos de la temporada.
                  </Text>
                </View>
                <Pressable
                  onPress={() => abrirCatalogo()}
                  accessibilityRole="button"
                  accessibilityLabel="Ver catálogo completo"
                  style={styles.verTodoBoton}
                >
                  <Text style={styles.verTodoTexto}>VER TODO</Text>
                </Pressable>
              </View>
            </View>
          </View>
        }
        ListFooterComponent={
          <View>
            <View style={styles.footer}>
              <Text style={styles.footerEdicion}>HOODSTORE / SIN REGLAS</Text>
              <Text style={styles.footerTitular}>
                EL LOOK ES TUYO.{"\n"}EL RESTO TAMBIÉN.
              </Text>
              <Text style={styles.footerDescripcion}>
                Explora la colección completa y encuentra tu próxima pieza
                favorita.
              </Text>
              <Pressable
                style={styles.footerBoton}
                onPress={() => abrirCatalogo()}
                accessibilityRole="button"
                accessibilityLabel="Explorar todo el catálogo"
              >
                <Text style={styles.footerBotonTexto}>
                  EXPLORAR {productos.length} PRODUCTOS
                </Text>
              </Pressable>
              <View style={styles.footerLinea} />
              <View style={styles.footerBase}>
                <Text style={styles.footerBaseTexto}>HOODSTORE.</Text>
                <Text style={styles.footerBaseTexto}>STREETWEAR / MX</Text>
              </View>
            </View>
            <View style={styles.footerAnchoCompleto}>
              <HoodFooter />
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pagina: {
    flex: 1,
    backgroundColor: "#F7F6F2",
  },
  contenido: {
    paddingHorizontal: 18,
    paddingBottom: 32,
  },
  filaProductos: {
    justifyContent: "space-between",
  },

  // El póster se centra sin recortar, aunque haya que reducir su ancho.
  hero: {
    marginHorizontal: -18,
    position: "relative",
    backgroundColor: "#151619",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  // Ubicación proporcional al banner original (941 × 1672).
  // El botón es un componente real, no parte de la imagen.
  heroBotonContenedor: {
    position: "absolute",
    left: "24.5%",
    width: "51%",
    top: "85.7%",
    height: "5.5%",
  },

  encabezadoSeccion: {
    marginTop: 38,
    marginBottom: 19,
  },
  numeroSeccion: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.5,
    color: "#5666E9",
    marginBottom: 10,
  },
  tituloSeccion: {
    fontSize: 27,
    letterSpacing: -0.9,
    color: "#17181D",
    fontWeight: "900",
  },
  subtituloSeccion: {
    color: "#777771",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 5,
  },
  encabezadoDestacados: {
    marginBottom: 22,
    marginTop: 42,
  },
  destacadosTituloFila: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 12,
  },
  destacadosTituloGrupo: {
    flex: 1,
  },
  verTodoBoton: {
    paddingBottom: 4,
    paddingVertical: 6,
  },
  verTodoTexto: {
    color: "#5666E9",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  footerAnchoCompleto: {
    marginHorizontal: -18,
  },
  footer: {
    marginTop: 12,
    backgroundColor: "#1B1C21",
    paddingHorizontal: 24,
    paddingTop: 29,
    paddingBottom: 20,
  },
  footerEdicion: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.6,
    color: "#B6BBFF",
  },
  footerTitular: {
    color: "#FFFFFF",
    fontSize: 29,
    lineHeight: 32,
    fontWeight: "900",
    letterSpacing: -1.2,
    marginTop: 22,
  },
  footerDescripcion: {
    color: "#CACBD2",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 13,
    maxWidth: "93%",
  },
  footerBoton: {
    backgroundColor: "#5666E9",
    paddingHorizontal: 17,
    paddingVertical: 14,
    alignSelf: "flex-start",
    marginTop: 24,
  },
  footerBotonTexto: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.65,
  },
  footerLinea: {
    height: 1,
    backgroundColor: "#42444D",
    marginTop: 30,
    marginBottom: 14,
  },
  footerBase: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  footerBaseTexto: {
    fontSize: 9,
    fontWeight: "700",
    color: "#AAAAB4",
    letterSpacing: 0.7,
  },
});
