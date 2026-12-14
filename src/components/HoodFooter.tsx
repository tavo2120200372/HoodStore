import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { useTema } from "../context/ThemeContext";

type SeccionId = "recursos" | "ayuda" | "marca" | "promociones";

type EnlaceFooter = {
  texto: string;
  onPress: () => void;
};

type SeccionFooterProps = {
  id: SeccionId;
  titulo: string;
  enlaces: EnlaceFooter[];
  abierta: boolean;
  onToggle: (id: SeccionId) => void;
};

const COLORES = {
  fondo: "#FFFFFF",
  texto: "#17181D",
  secundario: "#777982",
  linea: "#E4E4E7",
  azul: "#5666E9",
};

function SeccionFooter({
  id,
  titulo,
  enlaces,
  abierta,
  onToggle,
}: SeccionFooterProps) {
  const { colores } = useTema();
  return (
    <View style={[styles.seccion, { borderBottomColor: colores.borde }]}>
      <Pressable
        onPress={() => onToggle(id)}
        style={({ pressed }) => [
          styles.cabeceraSeccion,
          pressed && styles.presionado,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`${titulo}, ${abierta ? "contraer" : "expandir"}`}
        accessibilityState={{ expanded: abierta }}
      >
        <Text style={[styles.tituloSeccion, { color: colores.texto }]}>
          {titulo}
        </Text>
        <Text
          style={[
            styles.indicador,
            { color: abierta ? colores.azul : colores.texto },
          ]}
        >
          {abierta ? "−" : "+"}
        </Text>
      </Pressable>

      {abierta && (
        <View style={styles.contenidoSeccion}>
          {enlaces.map((enlace) => (
            <Pressable
              key={enlace.texto}
              onPress={enlace.onPress}
              style={({ pressed }) => [
                styles.enlace,
                pressed && styles.presionado,
              ]}
              accessibilityRole="button"
            >
              <Text
                style={[styles.enlaceTexto, { color: colores.textoSecundario }]}
              >
                {enlace.texto}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

type HoodFooterProps = {
  sinMargenSuperior?: boolean;
};

export default function HoodFooter({
  sinMargenSuperior = false,
}: HoodFooterProps) {
  const router = useRouter();
  const { colores } = useTema();
  const [seccionAbierta, setSeccionAbierta] = useState<SeccionId | null>(
    "recursos",
  );

  const avisarPendiente = (apartado: string) => {
    Alert.alert(
      apartado,
      "Esta sección todavía está en desarrollo en HoodStore.",
    );
  };

  const cambiarSeccion = (id: SeccionId) => {
    setSeccionAbierta((anterior) => (anterior === id ? null : id));
  };

  const secciones: Array<{
    id: SeccionId;
    titulo: string;
    enlaces: EnlaceFooter[];
  }> = [
    {
      id: "recursos",
      titulo: "Recursos",
      enlaces: [
        {
          texto: "Explorar catálogo",
          onPress: () => router.push("/(tabs)/explore"),
        },
        {
          texto: "Colección de portada",
          onPress: () => router.push("/coleccion/portada"),
        },
        {
          texto: "Mi carrito",
          onPress: () => router.push("/(tabs)/carrito"),
        },
      ],
    },
    {
      id: "ayuda",
      titulo: "Ayuda",
      enlaces: [
        {
          texto: "Preguntas frecuentes",
          onPress: () => avisarPendiente("Preguntas frecuentes"),
        },
        {
          texto: "Envíos y devoluciones",
          onPress: () => avisarPendiente("Envíos y devoluciones"),
        },
        {
          texto: "Contacto y soporte",
          onPress: () => avisarPendiente("Contacto y soporte"),
        },
      ],
    },
    {
      id: "marca",
      titulo: "HoodStore",
      enlaces: [
        {
          texto: "Nuestra historia",
          onPress: () => avisarPendiente("Nuestra historia"),
        },
        {
          texto: "Edición 001 — Tu calle, tus reglas",
          onPress: () => router.push("/coleccion/portada"),
        },
        {
          texto: "Hazte miembro",
          onPress: () => avisarPendiente("Hazte miembro"),
        },
      ],
    },
    {
      id: "promociones",
      titulo: "Promociones y novedades",
      enlaces: [
        {
          texto: "Ver productos",
          onPress: () => router.push("/(tabs)/explore"),
        },
        {
          texto: "Próximos lanzamientos",
          onPress: () => avisarPendiente("Próximos lanzamientos"),
        },
      ],
    },
  ];

  const legales = [
    "Términos de uso",
    "Términos de venta",
    "Política de privacidad",
    "Aviso legal",
  ];

  return (
    <View
      style={[
        styles.footer,
        sinMargenSuperior && styles.sinMargenSuperior,
        { backgroundColor: colores.superficie, borderTopColor: colores.borde },
      ]}
    >
      <View style={styles.interior}>
        {secciones.map((seccion) => (
          <SeccionFooter
            key={seccion.id}
            {...seccion}
            abierta={seccionAbierta === seccion.id}
            onToggle={cambiarSeccion}
          />
        ))}

        <View style={[styles.region, { borderBottomColor: colores.borde }]}>
          <Text
            style={[styles.regionTexto, { color: colores.textoSecundario }]}
          >
            México
          </Text>
        </View>

        <View style={styles.marcaPie}>
          <Text style={[styles.marcaTexto, { color: colores.texto }]}>
            HOOD
            <Text style={[styles.marcaAzul, { color: colores.azul }]}>
              STORE.
            </Text>
          </Text>
          <Text style={[styles.slogan, { color: colores.textoSecundario }]}>
            STREETWEAR, SIN ETIQUETAS.
          </Text>
        </View>

        <Text style={[styles.copyright, { color: colores.textoSecundario }]}>
          © {new Date().getFullYear()} HoodStore. Todos los derechos reservados.
        </Text>

        <View style={styles.legales}>
          {legales.map((texto) => (
            <Pressable
              key={texto}
              onPress={() => avisarPendiente(texto)}
              style={({ pressed }) => [
                styles.legalItem,
                pressed && styles.presionado,
              ]}
              accessibilityRole="button"
            >
              <Text
                style={[styles.legalTexto, { color: colores.textoSecundario }]}
              >
                {texto}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    width: "100%",
    marginTop: 48,
    backgroundColor: COLORES.fondo,
    borderTopWidth: 1,
    borderTopColor: COLORES.linea,
  },
  sinMargenSuperior: {
    marginTop: 0,
  },
  interior: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 42,
  },
  seccion: {
    borderBottomWidth: 1,
    borderBottomColor: COLORES.linea,
  },
  cabeceraSeccion: {
    minHeight: 74,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 17,
  },
  tituloSeccion: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: COLORES.texto,
  },
  indicador: {
    minWidth: 34,
    textAlign: "center",
    fontSize: 26,
    lineHeight: 30,
    fontWeight: "300",
    color: COLORES.texto,
  },
  indicadorActivo: {
    color: COLORES.azul,
  },
  contenidoSeccion: {
    paddingBottom: 23,
    gap: 2,
  },
  enlace: {
    paddingVertical: 11,
    paddingRight: 25,
  },
  enlaceTexto: {
    fontSize: 16,
    lineHeight: 23,
    color: COLORES.secundario,
  },
  region: {
    paddingVertical: 25,
    borderBottomWidth: 1,
    borderBottomColor: COLORES.linea,
  },
  regionTexto: {
    fontSize: 17,
    fontWeight: "600",
    color: COLORES.secundario,
  },
  marcaPie: {
    paddingTop: 30,
    paddingBottom: 12,
  },
  marcaTexto: {
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: -1,
    color: COLORES.texto,
  },
  marcaAzul: {
    color: COLORES.azul,
  },
  slogan: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.7,
    color: COLORES.secundario,
    marginTop: 6,
  },
  copyright: {
    fontSize: 13,
    lineHeight: 20,
    color: COLORES.secundario,
    paddingTop: 13,
    paddingBottom: 13,
  },
  legales: {
    paddingTop: 5,
  },
  legalItem: {
    paddingVertical: 8,
  },
  legalTexto: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORES.secundario,
  },
  presionado: {
    opacity: 0.55,
  },
});
