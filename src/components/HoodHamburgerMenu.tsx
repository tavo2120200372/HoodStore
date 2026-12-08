import { usePathname, useRouter } from "expo-router";
import { useState, type ReactNode } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const AZUL = "#5666E9";
const TINTA = "#17181D";
const ALTURA_HEADER = 60;

type Destino = "inicio" | "catalogo" | "carrito";
type Panel = "menu" | "perfil" | null;

// Trazos construidos con React Native: no requieren librerías de iconos.
function Buscar() {
  return (
    <View style={styles.icono} accessible={false}>
      <View style={styles.lupaCirculo} />
      <View style={styles.lupaMango} />
    </View>
  );
}

function Perfil() {
  return (
    <View style={styles.icono} accessible={false}>
      <View style={styles.perfilCabeza} />
      <View style={styles.perfilCuerpo} />
    </View>
  );
}

function Bolsa() {
  return (
    <View style={styles.icono} accessible={false}>
      <View style={styles.bolsaAsa} />
      <View style={styles.bolsaCuerpo} />
    </View>
  );
}

function Hamburguesa() {
  return (
    <View style={styles.hamburguesa} accessible={false}>
      <View style={styles.lineaMenu} />
      <View style={styles.lineaMenu} />
      <View style={styles.lineaMenu} />
    </View>
  );
}

type AccesoProps = {
  etiqueta: string;
  onPress: () => void;
  activo?: boolean;
  children: ReactNode;
};

function Acceso({ etiqueta, onPress, activo = false, children }: AccesoProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={etiqueta}
      accessibilityState={{ selected: activo }}
      hitSlop={4}
      style={({ pressed }) => [styles.acceso, pressed && styles.accesoPulsado]}
    >
      {children}
      {activo && <View style={styles.accesoActivo} />}
    </Pressable>
  );
}

export default function HoodHamburgerMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [panel, setPanel] = useState<Panel>(null);

  const compacto = width < 375;
  const rutaActual: Destino = pathname.includes("/carrito")
    ? "carrito"
    : pathname.includes("/explore")
      ? "catalogo"
      : "inicio";

  const navegar = (destino: Destino) => {
    setPanel(null);
    if (destino === "inicio") router.navigate("/(tabs)");
    if (destino === "catalogo") router.navigate("/(tabs)/explore");
    if (destino === "carrito") router.navigate("/(tabs)/carrito");
  };

  const buscar = () => {
    setPanel(null);
    router.navigate({
      pathname: "/(tabs)/explore",
      params: { categoria: "Todos" },
    });
  };

  return (
    <>
      <SafeAreaView style={styles.zonaSuperior} edges={["top"]}>
        <View style={styles.encabezado}>
          <Pressable
            onPress={() => navegar("inicio")}
            accessibilityRole="button"
            accessibilityLabel="Ir al inicio de HoodStore"
            style={styles.marca}
          >
            <Text
              style={[styles.nombreMarca, { fontSize: compacto ? 18 : 21 }]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              HOOD<Text style={styles.nombreAzul}>STORE.</Text>
            </Text>
            <Text
              style={[styles.eslogan, { fontSize: compacto ? 6.1 : 7 }]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              STREETWEAR, SIN ETIQUETAS.
            </Text>
          </Pressable>

          <View style={[styles.acciones, { gap: compacto ? 0 : 2 }]}>
            <Acceso etiqueta="Buscar productos" onPress={buscar}>
              <Buscar />
            </Acceso>
            <Acceso etiqueta="Mi perfil" onPress={() => setPanel("perfil")}>
              <Perfil />
            </Acceso>
            <Acceso
              etiqueta="Abrir carrito"
              onPress={() => navegar("carrito")}
              activo={rutaActual === "carrito"}
            >
              <Bolsa />
            </Acceso>
            <Acceso
              etiqueta="Abrir menú"
              onPress={() => setPanel("menu")}
              activo={panel === "menu"}
            >
              <Hamburguesa />
            </Acceso>
          </View>
        </View>
      </SafeAreaView>

      <Modal
        visible={panel !== null}
        transparent
        statusBarTranslucent
        animationType="fade"
        onRequestClose={() => setPanel(null)}
      >
        <View style={styles.modal}>
          <Pressable
            style={styles.fondoModal}
            onPress={() => setPanel(null)}
            accessibilityRole="button"
            accessibilityLabel="Cerrar menú"
          />
          <View
            style={[
              styles.panel,
              {
                top: insets.top + ALTURA_HEADER + 7,
                width: Math.min(310, width - 32),
              },
            ]}
          >
            <View style={styles.panelSuperior}>
              <Text style={styles.panelTitulo}>
                HOOD<Text style={styles.nombreAzul}>STORE.</Text>
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Cerrar panel"
                onPress={() => setPanel(null)}
                hitSlop={8}
              >
                <Text style={styles.cerrar}>CERRAR</Text>
              </Pressable>
            </View>

            {panel === "menu" ? (
              <View style={styles.lista}>
                {(
                  [
                    ["inicio", "Inicio"],
                    ["catalogo", "Catálogo"],
                    ["carrito", "Carrito"],
                  ] as const
                ).map(([destino, titulo]) => (
                  <Pressable
                    key={destino}
                    onPress={() => navegar(destino)}
                    accessibilityRole="button"
                    accessibilityLabel={titulo}
                    accessibilityState={{ selected: rutaActual === destino }}
                    style={({ pressed }) => [
                      styles.fila,
                      rutaActual === destino && styles.filaActual,
                      pressed && styles.filaPulsada,
                    ]}
                  >
                    <Text
                      style={[
                        styles.textoFila,
                        rutaActual === destino && styles.textoActual,
                      ]}
                    >
                      {titulo}
                    </Text>
                    {rutaActual === destino && (
                      <View style={styles.rayaActual} />
                    )}
                  </Pressable>
                ))}
              </View>
            ) : (
              <View style={styles.perfilPanel}>
                <Text style={styles.perfilTitulo}>MI CUENTA</Text>
                <Text style={styles.perfilTexto}>
                  La sección de perfil estará disponible próximamente.
                </Text>
                <Pressable
                  onPress={buscar}
                  accessibilityRole="button"
                  accessibilityLabel="Explorar catálogo"
                  style={({ pressed }) => [
                    styles.perfilBoton,
                    pressed && { opacity: 0.8 },
                  ]}
                >
                  <Text style={styles.perfilBotonTexto}>EXPLORAR CATÁLOGO</Text>
                </Pressable>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  zonaSuperior: { backgroundColor: "#FFFFFF" },
  encabezado: {
    height: ALTURA_HEADER,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#DDDDE2",
  },
  marca: { flex: 1, minWidth: 0, justifyContent: "center", marginRight: 5 },
  nombreMarca: { color: TINTA, fontWeight: "900", letterSpacing: -0.9 },
  nombreAzul: { color: AZUL },
  eslogan: {
    marginTop: 3,
    color: "#71717A",
    fontWeight: "800",
    letterSpacing: 0.65,
  },
  // Elevamos los accesos para alinearlos con HOODSTORE (no con el eslogan).
  acciones: {
    flexDirection: "row",
    alignItems: "center",
    transform: [{ translateY: -7 }],
  },
  acceso: {
    width: 32,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 9,
  },
  accesoPulsado: { backgroundColor: "#EFF0FF" },
  accesoActivo: {
    position: "absolute",
    bottom: 1,
    width: 17,
    height: 2,
    borderRadius: 2,
    backgroundColor: AZUL,
  },
  icono: { width: 23, height: 23, position: "relative" },
  lupaCirculo: {
    position: "absolute",
    left: 1,
    top: 1,
    width: 15,
    height: 15,
    borderWidth: 1.7,
    borderRadius: 9,
    borderColor: AZUL,
  },
  lupaMango: {
    position: "absolute",
    left: 15,
    top: 16,
    width: 9,
    height: 1.7,
    borderRadius: 2,
    backgroundColor: AZUL,
    transform: [{ rotate: "45deg" }],
  },
  perfilCabeza: {
    position: "absolute",
    top: 1,
    left: 7,
    width: 9,
    height: 9,
    borderWidth: 1.7,
    borderRadius: 6,
    borderColor: AZUL,
  },
  perfilCuerpo: {
    position: "absolute",
    bottom: 2,
    left: 2,
    width: 19,
    height: 11,
    borderWidth: 1.7,
    borderBottomWidth: 0,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderColor: AZUL,
  },
  bolsaAsa: {
    position: "absolute",
    left: 7,
    top: 1,
    width: 10,
    height: 11,
    borderWidth: 1.7,
    borderBottomWidth: 0,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    borderColor: AZUL,
  },
  bolsaCuerpo: {
    position: "absolute",
    left: 2,
    top: 8,
    width: 20,
    height: 15,
    borderWidth: 1.7,
    borderRadius: 4,
    borderColor: AZUL,
  },
  hamburguesa: { width: 20, gap: 4 },
  lineaMenu: { width: 20, height: 1.8, backgroundColor: AZUL, borderRadius: 2 },
  modal: { flex: 1 },
  fondoModal: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(16,17,23,0.42)",
  },
  panel: {
    position: "absolute",
    right: 12,
    padding: 17,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E5E5EB",
    shadowColor: "#000000",
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 14,
    elevation: 12,
  },
  panelSuperior: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ECECF1",
  },
  panelTitulo: { color: TINTA, fontWeight: "900", fontSize: 19 },
  cerrar: { color: "#656571", fontSize: 10, fontWeight: "800" },
  lista: { paddingTop: 9 },
  fila: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 48,
    paddingHorizontal: 13,
    borderRadius: 8,
  },
  filaActual: { backgroundColor: "#F0F1FF" },
  filaPulsada: { backgroundColor: "#E6E8FF" },
  textoFila: { color: TINTA, fontSize: 16, fontWeight: "700" },
  textoActual: { color: AZUL },
  rayaActual: { height: 23, width: 3, borderRadius: 2, backgroundColor: AZUL },
  perfilPanel: { paddingTop: 20 },
  perfilTitulo: { color: TINTA, fontSize: 18, fontWeight: "900" },
  perfilTexto: {
    color: "#696A76",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
  },
  perfilBoton: {
    marginTop: 22,
    borderRadius: 9,
    backgroundColor: AZUL,
    alignItems: "center",
    paddingVertical: 13,
  },
  perfilBotonTexto: { color: "#FFFFFF", fontWeight: "800", fontSize: 11 },
});
