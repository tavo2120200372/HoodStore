import { router } from "expo-router";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CreditCard,
  Headphones,
  MapPin,
  Package,
  Settings,
} from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import HoodThemeSelector from "../../components/HoodThemeSelector";
import { useAuth } from "../../context/AuthContext";
import { useFavoritos } from "../../context/FavoritosContext";
import { useHideTabBarOnScroll } from "../../context/TabBarScrollContext";
import { useTema } from "../../context/ThemeContext";
import { supabase } from "../../lib/supabase";

const opcionesPendientes = [
  { titulo: "Mis pedidos", Icono: Package },
  { titulo: "Direcciones de envío", Icono: MapPin },
  { titulo: "Métodos de pago", Icono: CreditCard },
  { titulo: "Notificaciones", Icono: Bell },
  { titulo: "Ayuda y soporte", Icono: Headphones },
];

export default function PerfilScreen() {
  const { scrollProps } = useHideTabBarOnScroll();
  const { productosFavoritos, cargado } = useFavoritos();
  const { colores, oscuro, modo } = useTema();
  const { usuario, cargando } = useAuth();
  const [saliendo, setSaliendo] = useState(false);
  const [errorSalida, setErrorSalida] = useState("");
  const [ajustesAbiertos, setAjustesAbiertos] = useState(false);
  const [aparienciaAbierta, setAparienciaAbierta] = useState(false);
  const [anchoMiniaturas, setAnchoMiniaturas] = useState(0);
  const cantidad = productosFavoritos.length;
  const separacionMiniaturas = 8;
  const anchoMiniatura =
    anchoMiniaturas > 0 ? (anchoMiniaturas - separacionMiniaturas * 3) / 4 : 60;
  const nombreTema =
    modo === "claro" ? "Claro" : modo === "oscuro" ? "Oscuro" : "Automático";

  async function cerrarSesion() {
    if (!supabase || saliendo) return;
    setErrorSalida("");
    setSaliendo(true);
    try {
      const { error } = await supabase.auth.signOut({ scope: "local" });
      if (error)
        setErrorSalida(
          "No se pudo confirmar el cierre en el servidor. Revisa tu conexión.",
        );
    } catch {
      setErrorSalida("No se pudo cerrar la sesión. Vuelve a intentarlo.");
    } finally {
      setSaliendo(false);
    }
  }

  return (
    <ScrollView
      {...scrollProps}
      style={[styles.pagina, { backgroundColor: colores.fondo }]}
      contentContainerStyle={styles.contenido}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <View style={styles.identidad}>
          <View style={styles.avatar}>
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              style={styles.avatarTexto}
            >
              {usuario?.iniciales ?? "HS"}
            </Text>
          </View>
          {cargando ? (
            <ActivityIndicator
              style={styles.espera}
              color="#FFFFFF"
              accessibilityLabel="Recuperando sesión"
            />
          ) : usuario ? (
            <>
              <Text style={styles.heroTitulo} numberOfLines={2}>
                {usuario.nombre}
              </Text>
              <Text selectable style={styles.heroDescripcion}>
                {usuario.correo}
              </Text>
            </>
          ) : (
            <>
              <Text style={styles.heroTitulo}>Tu espacio HoodStore.</Text>
              <View style={styles.accionesAcceso}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push("/acceso")}
                  style={({ pressed }) => [
                    styles.accionAcceso,
                    styles.entrar,
                    pressed && styles.pulsado,
                  ]}
                >
                  <Text style={styles.textoAcceso}>Iniciar sesión</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() =>
                    router.push({
                      pathname: "/acceso",
                      params: { modo: "registro" },
                    })
                  }
                  style={({ pressed }) => [
                    styles.accionAcceso,
                    styles.registro,
                    pressed && styles.pulsado,
                  ]}
                >
                  <Text style={styles.textoAcceso}>Crear cuenta</Text>
                </Pressable>
              </View>
            </>
          )}
        </View>
      </View>

      <View style={styles.areaPrincipal}>
        <View
          style={[
            styles.favoritosPanel,
            {
              backgroundColor: colores.superficie,
              borderColor: colores.borde,
              shadowColor: colores.sombra,
            },
          ]}
        >
          <View style={styles.favoritosCabecera}>
            <View style={styles.favoritosTitulos}>
              <Text style={[styles.etiquetaSeccion, { color: colores.azul }]}>
                TU SELECCIÓN
              </Text>
              <Text style={[styles.favoritosTitulo, { color: colores.texto }]}>
                Mis favoritos
              </Text>
              <Text
                style={[
                  styles.favoritosDescripcion,
                  { color: colores.textoSecundario },
                ]}
              >
                {cargado
                  ? `${cantidad} ${cantidad === 1 ? "prenda guardada" : "prendas guardadas"}`
                  : "Cargando prendas guardadas..."}
              </Text>
            </View>
            <View
              style={[styles.contador, { backgroundColor: colores.azulSuave }]}
            >
              <Text style={[styles.contadorTexto, { color: colores.azul }]}>
                {cargado ? cantidad : "…"}
              </Text>
            </View>
          </View>

          {productosFavoritos.length > 0 ? (
            <View
              style={styles.miniaturasContenedor}
              onLayout={({ nativeEvent }) => {
                const ancho = nativeEvent.layout.width;
                if (Math.abs(ancho - anchoMiniaturas) > 1) {
                  setAnchoMiniaturas(ancho);
                }
              }}
            >
              <ScrollView
                horizontal
                scrollEnabled={cantidad > 4}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.miniaturas}
              >
                {productosFavoritos.map((producto) => (
                  <Pressable
                    key={producto.id}
                    onPress={() =>
                      router.push({
                        pathname: "/producto/[id]",
                        params: { id: producto.id },
                      })
                    }
                    accessibilityRole="button"
                    accessibilityLabel={`Ver ${producto.nombre}`}
                    style={[
                      styles.miniaturaMarco,
                      {
                        width: anchoMiniatura,
                        height: anchoMiniatura,
                        backgroundColor: colores.superficieElevada,
                      },
                    ]}
                  >
                    <Image
                      source={producto.imagen}
                      style={styles.miniatura}
                      resizeMode="contain"
                      accessibilityLabel={producto.nombre}
                    />
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          ) : (
            <Text
              style={[styles.sinFavoritos, { color: colores.textoSecundario }]}
            >
              Guarda las prendas que más te gusten y aparecerán aquí.
            </Text>
          )}

          <Pressable
            onPress={() => router.navigate("/(tabs)/favoritos")}
            accessibilityRole="button"
            accessibilityLabel="Ver mis favoritos"
            style={({ pressed }) => [
              styles.favoritosBoton,
              { backgroundColor: oscuro ? colores.azul : "#17181D" },
              pressed && styles.pulsado,
            ]}
          >
            <Text style={styles.favoritosBotonTexto}>VER MIS FAVORITOS</Text>
            <ChevronRight size={19} color="#FFFFFF" strokeWidth={2} />
          </Pressable>
        </View>

        {usuario && (
          <>
            <Text
              style={[styles.seccionNombre, { color: colores.textoSecundario }]}
            >
              TU CUENTA
            </Text>
            <View
              style={[
                styles.listaOpciones,
                {
                  backgroundColor: colores.superficie,
                  borderColor: colores.borde,
                },
              ]}
            >
              {opcionesPendientes.map(({ titulo, Icono }, indice) => (
                <View
                  key={titulo}
                  style={[
                    styles.filaOpcion,
                    indice < opcionesPendientes.length - 1 && {
                      borderBottomWidth: StyleSheet.hairlineWidth,
                      borderBottomColor: colores.borde,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.filaIcono,
                      { backgroundColor: colores.superficieElevada },
                    ]}
                  >
                    <Icono
                      size={19}
                      strokeWidth={1.7}
                      color={colores.textoSecundario}
                    />
                  </View>
                  <Text style={[styles.filaTitulo, { color: colores.texto }]}>
                    {titulo}
                  </Text>
                  <Text
                    style={[
                      styles.filaPendiente,
                      { color: colores.textoSecundario },
                    ]}
                  >
                    Próximamente
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}
        <Text
          style={[styles.seccionNombre, { color: colores.textoSecundario }]}
        >
          PERSONALIZACIÓN
        </Text>
        <View
          style={[
            styles.listaOpciones,
            { backgroundColor: colores.superficie, borderColor: colores.borde },
          ]}
        >
          <Pressable
            onPress={() => setAjustesAbiertos((valor) => !valor)}
            accessibilityRole="button"
            accessibilityLabel="Ajustes de HoodStore"
            accessibilityState={{ expanded: ajustesAbiertos }}
            style={({ pressed }) => [
              styles.filaOpcion,
              pressed && styles.pulsado,
            ]}
          >
            <View
              style={[styles.filaIcono, { backgroundColor: colores.azulSuave }]}
            >
              <Settings size={19} strokeWidth={1.7} color={colores.azul} />
            </View>
            <View style={styles.opcionTextos}>
              <Text style={[styles.filaTitulo, { color: colores.texto }]}>
                Ajustes
              </Text>
              <Text
                style={[
                  styles.filaSubtitulo,
                  { color: colores.textoSecundario },
                ]}
              >
                Apariencia: {nombreTema}
              </Text>
            </View>
            {ajustesAbiertos ? (
              <ChevronUp size={19} color={colores.textoSecundario} />
            ) : (
              <ChevronDown size={19} color={colores.textoSecundario} />
            )}
          </Pressable>

          {ajustesAbiertos && (
            <View
              style={[styles.ajustesPanel, { borderTopColor: colores.borde }]}
            >
              <Pressable
                onPress={() => setAparienciaAbierta((valor) => !valor)}
                accessibilityRole="button"
                accessibilityLabel="Seleccionar apariencia"
                accessibilityState={{ expanded: aparienciaAbierta }}
                style={({ pressed }) => [
                  styles.aparienciaFila,
                  pressed && styles.pulsado,
                ]}
              >
                <View style={styles.opcionTextos}>
                  <Text
                    style={[styles.aparienciaTitulo, { color: colores.texto }]}
                  >
                    Apariencia
                  </Text>
                  <Text
                    style={[
                      styles.filaSubtitulo,
                      { color: colores.textoSecundario },
                    ]}
                  >
                    {nombreTema}
                  </Text>
                </View>
                {aparienciaAbierta ? (
                  <ChevronUp size={19} color={colores.azul} />
                ) : (
                  <ChevronDown size={19} color={colores.azul} />
                )}
              </Pressable>
              {aparienciaAbierta && <HoodThemeSelector />}
            </View>
          )}
        </View>

        {usuario && (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: saliendo, busy: saliendo }}
            disabled={saliendo}
            onPress={cerrarSesion}
            style={({ pressed }) => [
              styles.salir,
              {
                borderColor: colores.borde,
                backgroundColor: colores.superficie,
              },
              pressed && styles.pulsado,
            ]}
          >
            <Text style={[styles.textoAcceso, { color: colores.texto }]}>
              {saliendo ? "Cerrando sesión…" : "Cerrar sesión"}
            </Text>
          </Pressable>
        )}
        {!!errorSalida && (
          <Text
            accessibilityRole="alert"
            style={[styles.notaFinal, { color: colores.texto }]}
          >
            {errorSalida}
          </Text>
        )}
        <Text style={[styles.notaFinal, { color: colores.textoSecundario }]}>
          Tus favoritos y tu bolsa se mantienen en este dispositivo al cambiar
          de cuenta.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pagina: { flex: 1 },
  contenido: { paddingBottom: 42 },
  hero: {
    backgroundColor: "#191A20",
    paddingHorizontal: 21,
    paddingTop: 16,
    paddingBottom: 52,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  espera: { marginVertical: 22 },
  accionesAcceso: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: "100%",
    maxWidth: 420,
    marginTop: 18,
    gap: 10,
  },
  accionAcceso: {
    flexGrow: 1,
    flexBasis: 122,
    paddingHorizontal: 9,
    paddingVertical: 13,
    minHeight: 47,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  entrar: { backgroundColor: "#4E5EDC" },
  registro: { borderWidth: 1, borderColor: "#777C90" },
  textoAcceso: {
    fontSize: 14,
    fontWeight: "800",
    color: "#FFFFFF",
    textAlign: "center",
  },
  salir: {
    marginTop: 24,
    borderWidth: 1,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    minHeight: 48,
  },
  identidad: { alignItems: "center", paddingTop: 4 },
  avatar: {
    width: 71,
    height: 71,
    borderRadius: 36,
    backgroundColor: "#5666E9",
    borderWidth: 3,
    borderColor: "#727FF6",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarTexto: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: -1,
  },
  heroTitulo: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: -0.7,
    marginTop: 12,
    textAlign: "center",
  },
  heroDescripcion: {
    color: "#C8CAD4",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
    textAlign: "center",
  },
  areaPrincipal: { paddingHorizontal: 18 },
  favoritosPanel: {
    borderRadius: 18,
    borderWidth: 1,
    marginTop: -28,
    padding: 19,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  favoritosCabecera: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  favoritosTitulos: { flex: 1 },
  etiquetaSeccion: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.4,
  },
  favoritosTitulo: {
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: -0.5,
    marginTop: 7,
  },
  favoritosDescripcion: { fontSize: 12, marginTop: 5 },
  contador: {
    minWidth: 45,
    height: 45,
    paddingHorizontal: 10,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  contadorTexto: { fontSize: 24, fontWeight: "900" },
  miniaturasContenedor: {
    width: "100%",
    marginTop: 19,
    overflow: "hidden",
  },
  miniaturas: {
    flexDirection: "row",
    gap: 8,
  },
  miniaturaMarco: {
    borderRadius: 11,
    overflow: "hidden",
  },
  miniatura: { width: "100%", height: "100%" },
  sinFavoritos: { fontSize: 12, lineHeight: 19, marginTop: 16 },
  favoritosBoton: {
    marginTop: 18,
    borderRadius: 12,
    minHeight: 47,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  favoritosBotonTexto: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 11,
    letterSpacing: 0.6,
  },
  seccionNombre: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.4,
    marginTop: 30,
    marginBottom: 10,
    marginLeft: 4,
  },
  listaOpciones: {
    borderRadius: 17,
    borderWidth: 1,
    overflow: "hidden",
  },
  filaOpcion: {
    minHeight: 63,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 11,
    gap: 12,
  },
  filaIcono: {
    width: 38,
    height: 38,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
  },
  filaTitulo: { flex: 1, fontSize: 13, fontWeight: "700" },
  filaPendiente: { fontSize: 9, fontWeight: "600" },
  opcionTextos: { flex: 1 },
  filaSubtitulo: { fontSize: 11, marginTop: 4 },
  ajustesPanel: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  aparienciaFila: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 9,
  },
  aparienciaTitulo: { fontSize: 14, fontWeight: "700" },
  notaFinal: {
    fontSize: 11,
    lineHeight: 18,
    marginTop: 24,
    marginHorizontal: 5,
  },
  pulsado: { opacity: 0.72 },
});
