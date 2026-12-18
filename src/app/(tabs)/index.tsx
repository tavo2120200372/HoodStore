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
import { useHideTabBarOnScroll } from "../../context/TabBarScrollContext";
import { useTema } from "../../context/ThemeContext";
import { categorias, productos } from "../../data/productos";

const destacados = productos.filter((producto) => producto.destacado);
const seleccion = (destacados.length > 0 ? destacados : productos).slice(0, 8);

const heroBanner = require("../../../assets/images/banners/hoodstore_banner_sin_boton.jpg");

export default function HomeScreen() {
  const { scrollProps } = useHideTabBarOnScroll();
  const { width: anchoPantalla, height: altoVentana } = useWindowDimensions();
  const { colores } = useTema();
  const [altoLista, setAltoLista] = useState(0);

  const altoVisible = altoLista || Math.max(1, altoVentana - 80);
  const altoMaximoHero = Math.max(1, altoVisible - 14);
  const proporcionHero = 941 / 1672;
  const anchoHero = Math.min(anchoPantalla, altoMaximoHero * proporcionHero);
  const altoHero = anchoHero / proporcionHero;
  const tamanoFooterTitulo = Math.min(34, Math.max(26, anchoPantalla * 0.08));

  const abrirCatalogo = (categoria?: string) => {
    router.push({
      pathname: "/(tabs)/explore",
      params: categoria ? { categoria } : {},
    });
  };

  return (
    <SafeAreaView
      style={[styles.pagina, { backgroundColor: colores.fondo }]}
      edges={[]}
    >
      <FlatList
        {...scrollProps}
        style={{ backgroundColor: colores.fondo }}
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
          <View style={{ backgroundColor: colores.fondo }}>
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
                    label="Ver colección"
                    onPress={() => router.push("/coleccion/portada")}
                  />
                </View>
              </View>
            </View>

            <HoodExploreCategories
              categorias={categorias.filter(
                (categoria) => categoria !== "Todos",
              )}
              productos={productos}
              onSelect={abrirCatalogo}
              onViewAll={() => abrirCatalogo()}
            />

            <View style={styles.campanaAnchoCompleto}>
              <HoodSneakerCampaign onPress={() => abrirCatalogo("Sneakers")} />
            </View>

            <View
              style={[styles.encabezadoSeccion, styles.encabezadoDestacados]}
            >
              <View style={styles.destacadosTituloFila}>
                <View style={styles.destacadosTituloGrupo}>
                  <Text
                    style={[styles.tituloSeccion, { color: colores.texto }]}
                  >
                    La selección.
                  </Text>
                  <Text
                    style={[
                      styles.subtituloSeccion,
                      { color: colores.textoSecundario },
                    ]}
                  >
                    Favoritos de la temporada.
                  </Text>
                </View>
                <Pressable
                  onPress={() => abrirCatalogo()}
                  accessibilityRole="button"
                  accessibilityLabel="Ver catálogo completo"
                  style={styles.verTodoBoton}
                >
                  <Text style={[styles.verTodoTexto, { color: colores.azul }]}>
                    VER TODO
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        }
        ListFooterComponent={
          <View>
            <View style={styles.footer}>
              <View style={styles.footerInterior}>
                <View style={styles.footerEtiquetaFila}>
                  <View style={styles.footerAcento} />
                  <Text style={styles.footerEdicion}>
                    HOODSTORE / SIN REGLAS
                  </Text>
                </View>

                <View style={styles.footerTituloGrupo}>
                  <Text
                    style={[
                      styles.footerTitular,
                      {
                        fontSize: tamanoFooterTitulo,
                        lineHeight: tamanoFooterTitulo * 1.07,
                      },
                    ]}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.75}
                  >
                    EL LOOK ES TUYO.
                  </Text>
                  <Text
                    style={[
                      styles.footerTitular,
                      styles.footerTitularAzul,
                      {
                        fontSize: tamanoFooterTitulo,
                        lineHeight: tamanoFooterTitulo * 1.07,
                      },
                    ]}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.75}
                  >
                    EL RESTO TAMBIÉN.
                  </Text>
                </View>

                <Text style={styles.footerDescripcion}>
                  Explora la colección completa y encuentra tu próxima pieza
                  favorita.
                </Text>
                <Pressable
                  style={({ pressed }) => [
                    styles.footerBoton,
                    pressed && styles.footerBotonPulsado,
                  ]}
                  onPress={() => abrirCatalogo()}
                  accessibilityRole="button"
                  accessibilityLabel="Explorar todo el catálogo"
                >
                  <Text style={styles.footerBotonTexto}>
                    EXPLORAR PRODUCTOS
                  </Text>
                </Pressable>

                <View style={styles.footerLinea} />
                <View style={styles.footerBase}>
                  <Text style={styles.footerBaseTexto}>HOODSTORE.</Text>
                  <Text style={styles.footerBaseTexto}>STREETWEAR / MX</Text>
                </View>
              </View>
            </View>
            <View style={styles.footerAnchoCompleto}>
              <HoodFooter sinMargenSuperior />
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
    paddingBottom: 0,
  },
  filaProductos: {
    justifyContent: "space-between",
  },
  campanaAnchoCompleto: {
    marginHorizontal: -18,
  },

  hero: {
    marginHorizontal: -18,
    position: "relative",
    backgroundColor: "#151619",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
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
    marginHorizontal: -18,
    marginTop: 26,
    backgroundColor: "#191A20",
    width: "auto",
    overflow: "hidden",
  },
  footerInterior: {
    width: "100%",
    maxWidth: 620,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingTop: 35,
    paddingBottom: 25,
  },
  footerEtiquetaFila: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  footerAcento: {
    width: 4,
    height: 23,
    borderRadius: 3,
    backgroundColor: "#5666E9",
  },
  footerEdicion: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    color: "#B6BCFF",
  },
  footerTituloGrupo: {
    marginTop: 28,
    gap: 3,
  },
  footerTitular: {
    color: "#FFFFFF",
    fontWeight: "900",
    letterSpacing: -1.1,
    includeFontPadding: false,
  },
  footerTitularAzul: {
    color: "#7483FF",
  },
  footerDescripcion: {
    color: "#C8CAD4",
    fontSize: 14,
    lineHeight: 22,
    marginTop: 18,
    maxWidth: 400,
  },
  footerBoton: {
    backgroundColor: "#5666E9",
    borderRadius: 11,
    paddingHorizontal: 25,
    paddingVertical: 17,
    alignSelf: "flex-start",
    alignItems: "center",
    marginTop: 27,
    minWidth: 226,
  },
  footerBotonPulsado: {
    opacity: 0.88,
    transform: [{ scale: 0.975 }],
  },
  footerBotonTexto: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1,
  },
  footerLinea: {
    height: 1,
    backgroundColor: "#42444D",
    marginTop: 33,
    marginBottom: 18,
  },
  footerBase: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  footerBaseTexto: {
    fontSize: 10,
    fontWeight: "700",
    color: "#AAAAB4",
    letterSpacing: 0.7,
  },
});
