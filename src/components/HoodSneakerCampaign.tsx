import { useState } from "react";
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import HoodSneakerButton from "./HoodSneakerButton";

// Conservamos la misma fotografía local de la campaña.
const sneakerFoto = require("../../assets/images/banners/sneaker_campaign_photo.jpg");
const FOTO_ANCHO = 1594;
const FOTO_ALTO = 986;

type Props = {
  onPress: () => void;
};

export default function HoodSneakerCampaign({ onPress }: Props) {
  const { width: anchoPantalla } = useWindowDimensions();
  const [anchoMedido, setAnchoMedido] = useState(0);

  const ancho =
    anchoMedido > 0 ? anchoMedido : Math.min(620, anchoPantalla - 36);
  const escala = ancho / 350;
  const altoFoto = ancho * (FOTO_ALTO / FOTO_ANCHO);
  // El pie usa la misma proporción de la referencia, sin crecer por contenido.
  const altoPie = ancho * 0.312;

  return (
    <View
      style={styles.campana}
      onLayout={({ nativeEvent }) => {
        const medido = nativeEvent.layout.width;
        if (medido > 0 && Math.abs(medido - anchoMedido) > 1) {
          setAnchoMedido(medido);
        }
      }}
    >
      {/* Franja superior de la campaña. */}
      <View
        style={[
          styles.cabecera,
          { height: 33 * escala, paddingHorizontal: 16 * escala },
        ]}
      >
        <Text
          style={[styles.cabeceraTexto, { fontSize: 10.5 * escala }]}
          adjustsFontSizeToFit
          numberOfLines={1}
        >
          NEW STYLE
        </Text>
        <View style={[styles.separador, { height: 16 * escala }]} />
        <Text
          style={[
            styles.cabeceraTexto,
            { fontSize: 10.5 * escala, textAlign: "right" },
          ]}
          adjustsFontSizeToFit
          numberOfLines={1}
        >
          SNEAKER CULTURE
        </Text>
      </View>

      {/* Las letras y las esquinas son elementos React Native, no parte del JPG. */}
      <View
        style={{
          width: ancho,
          height: altoFoto,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Image
          source={sneakerFoto}
          style={[styles.imagenFondo, { width: ancho, height: altoFoto }]}
          resizeMode="contain"
          accessible={false}
        />
        <View
          pointerEvents="none"
          style={[styles.identidad, { top: 16 * escala, left: 17 * escala }]}
        >
          <Text
            style={[styles.nombreMarca, { fontSize: 21 * escala }]}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            HOOD<Text style={styles.nombreAcento}>STORE.</Text>
          </Text>
          <View
            style={[
              styles.submarcaFila,
              { marginTop: 4 * escala, gap: 7 * escala },
            ]}
          >
            <Text style={[styles.submarca, { fontSize: 7.8 * escala }]}>
              F O O T W E A R
            </Text>
            <View style={[styles.lineaAzulMarca, { width: 38 * escala }]} />
          </View>
        </View>

        {/* Marco compacto: esquina superior izquierda e inferior derecha. */}
        <View
          pointerEvents="none"
          style={[
            styles.marcoEdicion,
            {
              top: 18 * escala,
              right: 10 * escala,
              width: 70 * escala,
              height: 48 * escala,
            },
          ]}
        >
          <View
            style={[
              styles.esquinaSuperior,
              {
                width: 13 * escala,
                height: 13 * escala,
                borderWidth: Math.max(1, 0.75 * escala),
                borderRightWidth: 0,
                borderBottomWidth: 0,
              },
            ]}
          />
          <View style={styles.edicionPalabras}>
            <Text
              style={[
                styles.edicionTexto,
                { fontSize: 12 * escala, lineHeight: 13 * escala },
              ]}
            >
              THE
            </Text>
            <Text
              style={[
                styles.edicionTexto,
                { fontSize: 12 * escala, lineHeight: 13 * escala },
              ]}
            >
              SNEAKER
            </Text>
            <Text
              style={[
                styles.edicionTexto,
                styles.edicionAzul,
                { fontSize: 12 * escala, lineHeight: 13 * escala },
              ]}
            >
              EDIT
            </Text>
          </View>
          <View
            style={[
              styles.esquinaInferior,
              {
                width: 13 * escala,
                height: 13 * escala,
                borderWidth: Math.max(1, 0.75 * escala),
                borderLeftWidth: 0,
                borderTopWidth: 0,
              },
            ]}
          />
        </View>
      </View>

      {/* Pie de campaña: medidas proporcionales para reproducir la referencia. */}
      <View style={[styles.pie, { height: altoPie }]}>
        <View
          style={[
            styles.tituloPie,
            { left: 17 * escala, top: 19 * escala, width: ancho * 0.54 },
          ]}
        >
          <Text
            style={[
              styles.titular,
              {
                fontSize: 24.5 * escala,
                lineHeight: 24.2 * escala,
                letterSpacing: -1.2 * escala,
              },
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            DESDE ABAJO.
          </Text>
          <Text
            style={[
              styles.titular,
              styles.titularAzul,
              {
                fontSize: 24.5 * escala,
                lineHeight: 24.2 * escala,
                letterSpacing: -1.2 * escala,
              },
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            HACIA ARRIBA.
          </Text>
        </View>

        {/* El botón se centra respecto a TODO el pie, no solo al título. */}
        <View style={[styles.ctaCentrado, { right: 8 * escala }]}>
          <HoodSneakerButton
            onPress={onPress}
            label="VER SNEAKERS"
            style={{ width: ancho * 0.36 }}
          />
        </View>

        <Text
          style={[
            styles.descripcion,
            {
              left: 17 * escala,
              top: 72 * escala,
              fontSize: 11 * escala,
              lineHeight: 15 * escala,
            },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          Sneakers para cada movimiento.
        </Text>
        <View
          style={[
            styles.rayaAzul,
            {
              left: 17 * escala,
              top: 94 * escala,
              width: 37 * escala,
              height: 2 * escala,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  campana: {
    width: "100%",
    maxWidth: 620,
    alignSelf: "center",
    marginTop: 40,
    backgroundColor: "#191A1E",
    overflow: "hidden",
  },
  cabecera: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#17181C",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#C4C4C7",
  },
  cabeceraTexto: {
    color: "#FFFFFF",
    fontWeight: "900",
    letterSpacing: 0.95,
    flexShrink: 1,
  },
  imagenFondo: { position: "absolute", top: 0, left: 0 },
  separador: { width: 1, backgroundColor: "#96989F", marginHorizontal: 5 },
  identidad: { position: "absolute", width: "59%" },
  nombreMarca: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontStyle: "italic",
    letterSpacing: -1.25,
  },
  nombreAcento: { color: "#1477FF" },
  submarcaFila: { flexDirection: "row", alignItems: "center" },
  submarca: { color: "#FFFFFF", fontWeight: "800", letterSpacing: 0.55 },
  lineaAzulMarca: { height: 1.6, backgroundColor: "#1375FF" },
  marcoEdicion: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  edicionPalabras: {
    alignItems: "center",
    justifyContent: "center",
  },
  edicionTexto: {
    textAlign: "center",
    color: "#FFFFFF",
    fontStyle: "italic",
    fontWeight: "900",
    letterSpacing: -0.35,
    includeFontPadding: false,
  },
  edicionAzul: { color: "#167AFF" },
  esquinaSuperior: {
    position: "absolute",
    top: 0,
    left: 0,
    borderColor: "#FFFFFF",
  },
  esquinaInferior: {
    position: "absolute",
    right: 0,
    bottom: 0,
    borderColor: "#FFFFFF",
  },
  pie: {
    position: "relative",
    backgroundColor: "#191A1E",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#9B9CA3",
  },
  tituloPie: { position: "absolute" },
  titular: {
    color: "#FFFFFF",
    fontFamily: Platform.select({
      android: "sans-serif-black",
      default: undefined,
    }),
    fontWeight: "900",
    fontStyle: "italic",
    includeFontPadding: false,
  },
  titularAzul: { color: "#1682FF" },
  ctaCentrado: {
    position: "absolute",
    top: 0,
    bottom: 0,
    justifyContent: "center",
  },
  descripcion: {
    position: "absolute",
    color: "#F1F1F2",
    fontStyle: "italic",
    includeFontPadding: false,
  },
  rayaAzul: { position: "absolute", backgroundColor: "#1682FF" },
});
