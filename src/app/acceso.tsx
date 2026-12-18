import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, type ComponentRef } from "react";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HoodCampo from "../components/HoodCampo";
import { useAuth } from "../context/AuthContext";
import { useTema } from "../context/ThemeContext";
import { useAcceso } from "../hooks/useAcceso";
import { configurado, urlDeRetorno } from "../lib/supabase";

const paginas = {
  ingreso: { titulo: "Iniciar sesión", boton: "Iniciar sesión" },
  registro: { titulo: "Crear cuenta", boton: "Crear cuenta" },
  confirmar: { titulo: "Confirma tu correo", boton: "Reenviar enlace" },
  recuperar: { titulo: "Recupera tu cuenta", boton: "Enviar enlace" },
  espera: { titulo: "Revisa tu correo", boton: "Reenviar enlace" },
  cambiar: { titulo: "Nueva contraseña", boton: "Guardar contraseña" },
};

function volverAlPerfil() {
  if (router.canGoBack()) router.back();
  else router.replace("/(tabs)/perfil");
}

export default function AccesoScreen() {
  const {
    modo,
    code,
    error: fallo,
  } = useLocalSearchParams<{ modo?: string; code?: string; error?: string }>();
  const { usuario, cargando } = useAuth();
  const { colores, oscuro } = useTema();
  const { paso, datos, enviando, error, aviso, irA, editar, enviar } =
    useAcceso(
      modo === "registro" ? "registro" : "ingreso",
      typeof code === "string" ? code : undefined,
      fallo,
    );

  const correo = useRef<ComponentRef<typeof TextInput>>(null);
  const clave = useRef<ComponentRef<typeof TextInput>>(null);
  const repetida = useRef<ComponentRef<typeof TextInput>>(null);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const pagina = paginas[paso];
  const ingreso = paso === "ingreso";
  const registro = paso === "registro";
  const nueva = registro || paso === "cambiar";
  const esperaCorreo = paso === "espera" || paso === "confirmar";
  const bloqueado = enviando || cargando || !configurado;
  const acento = oscuro ? "#A5AEFF" : "#4051C5";
  const secundario = oscuro ? "#B9BBC7" : "#555662";

  useEffect(() => {
    if (usuario) volverAlPerfil();
  }, [usuario]);

  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, [paso]);

  function continuar() {
    if (bloqueado) return;
    Keyboard.dismiss();
    void enviar();
  }

  function enlace(texto: string, accion: () => void) {
    return (
      <Pressable
        accessibilityRole="button"
        disabled={enviando}
        onPress={accion}
        style={({ pressed }) => [s.enlace, pressed && s.presionado]}
      >
        <Text style={[s.enlaceTexto, { color: acento }]}>{texto}</Text>
      </Pressable>
    );
  }

  return (
    <SafeAreaView style={[s.pagina, { backgroundColor: colores.fondo }]}>
      <KeyboardAvoidingView
        style={s.pagina}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          ref={scroll}
          contentContainerStyle={s.contenido}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={[s.cabecera, { borderBottomColor: colores.borde }]}>
            <Text
              style={[s.marca, { color: colores.texto }]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              HOOD<Text style={{ color: colores.azul }}>STORE.</Text>
            </Text>
            {enlace("Volver al perfil", volverAlPerfil)}
          </View>

          <View style={s.cuerpo}>
            <Text style={[s.seccion, { color: acento }]}>MI CUENTA</Text>
            <Text
              accessibilityRole="header"
              style={[s.titulo, { color: colores.texto }]}
            >
              {pagina.titulo}
            </Text>
            {paso === "recuperar" && (
              <Text style={[s.descripcion, { color: secundario }]}>
                Escribe el correo de tu cuenta para recibir un enlace de
                recuperación.
              </Text>
            )}
            {esperaCorreo && (
              <Text style={[s.descripcion, { color: secundario }]}>
                {paso === "confirmar"
                  ? "Abre el enlace de confirmación que recibiste en "
                  : "Si existe una cuenta, enviaremos un enlace a "}
                <Text style={s.negrita}>{datos.correo}</Text>. Usa este mismo
                dispositivo y la aplicación desde la que lo solicitaste.
              </Text>
            )}

            {!configurado && (
              <Text
                accessibilityRole="alert"
                style={[
                  s.aviso,
                  { backgroundColor: colores.azulSuave, color: colores.texto },
                ]}
              >
                El acceso aún no está configurado. Puedes seguir explorando la
                tienda como invitado.
              </Text>
            )}
            {!!aviso && (
              <Text
                accessibilityLiveRegion="polite"
                style={[
                  s.aviso,
                  { backgroundColor: colores.azulSuave, color: colores.texto },
                ]}
              >
                {aviso}
              </Text>
            )}

            <View key={paso} style={s.campos}>
              {registro && (
                <HoodCampo
                  titulo="Nombre"
                  placeholder="Tu nombre"
                  autoCapitalize="words"
                  autoComplete="name"
                  maxLength={72}
                  value={datos.nombre}
                  onChangeText={(v) => editar("nombre", v)}
                  editable={!bloqueado}
                  returnKeyType="next"
                  onSubmitEditing={() => correo.current?.focus()}
                />
              )}
              {(ingreso || registro || paso === "recuperar") && (
                <HoodCampo
                  ref={correo}
                  titulo="Correo electrónico"
                  placeholder="tu@correo.com"
                  autoComplete="email"
                  keyboardType="email-address"
                  maxLength={254}
                  value={datos.correo}
                  onChangeText={(v) => editar("correo", v)}
                  editable={!bloqueado}
                  returnKeyType={paso === "recuperar" ? "send" : "next"}
                  onSubmitEditing={() =>
                    paso === "recuperar" ? continuar() : clave.current?.focus()
                  }
                />
              )}
              {(ingreso || nueva) && (
                <HoodCampo
                  ref={clave}
                  titulo={
                    paso === "cambiar" ? "Nueva contraseña" : "Contraseña"
                  }
                  placeholder={nueva ? "Mínimo 8 caracteres" : "Tu contraseña"}
                  autoComplete={ingreso ? "current-password" : "new-password"}
                  secreto
                  value={datos.clave}
                  onChangeText={(v) => editar("clave", v)}
                  editable={!bloqueado}
                  returnKeyType={ingreso ? "go" : "next"}
                  onSubmitEditing={() =>
                    ingreso ? continuar() : repetida.current?.focus()
                  }
                />
              )}
              {nueva && (
                <HoodCampo
                  ref={repetida}
                  titulo="Confirmar contraseña"
                  placeholder="Repite tu contraseña"
                  autoComplete="new-password"
                  secreto
                  value={datos.repetida}
                  onChangeText={(v) => editar("repetida", v)}
                  editable={!bloqueado}
                  returnKeyType="go"
                  onSubmitEditing={continuar}
                />
              )}
            </View>

            {ingreso && (
              <View style={s.ayuda}>
                {enlace("¿Olvidaste tu contraseña?", () => irA("recuperar"))}
              </View>
            )}
            {!!error && (
              <Text
                accessibilityRole="alert"
                accessibilityLiveRegion="assertive"
                style={[s.error, { color: oscuro ? "#FFA6AB" : "#AC2039" }]}
              >
                {error}
              </Text>
            )}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={pagina.boton}
              accessibilityState={{ disabled: bloqueado, busy: enviando }}
              disabled={bloqueado}
              onPress={continuar}
              style={({ pressed }) => [
                s.boton,
                { backgroundColor: oscuro ? "#A5AEFF" : "#17181D" },
                bloqueado && s.inactivo,
                pressed && s.presionado,
              ]}
            >
              {enviando ? (
                <ActivityIndicator color={oscuro ? "#101115" : "#FFFFFF"} />
              ) : (
                <Text
                  style={[
                    s.botonTexto,
                    { color: oscuro ? "#101115" : "#FFFFFF" },
                  ]}
                >
                  {pagina.boton}
                </Text>
              )}
            </Pressable>

            {esperaCorreo && (
              <View style={s.acciones}>
                {enlace("Cambiar correo", () =>
                  irA(paso === "confirmar" ? "registro" : "recuperar"),
                )}
              </View>
            )}
            <View style={[s.alternativa, { borderTopColor: colores.borde }]}>
              {(ingreso || registro) && (
                <Text style={[s.pregunta, { color: secundario }]}>
                  {ingreso ? "¿Aún no tienes cuenta?" : "¿Ya tienes cuenta?"}
                </Text>
              )}
              {ingreso
                ? enlace("Crear cuenta", () => irA("registro"))
                : enlace(
                    registro ? "Iniciar sesión" : "Volver al inicio de sesión",
                    () => irA("ingreso"),
                  )}
            </View>
          </View>
          {__DEV__ && (registro || paso === "recuperar") && (
            <Text selectable style={[s.infoDesarrollo, { color: secundario }]}>
              URL de retorno para Supabase{"\n"}
              {urlDeRetorno()}
            </Text>
          )}
          <View style={s.pie}>
            {enlace("Continuar como invitado", volverAlPerfil)}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  pagina: { flex: 1 },
  contenido: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 530,
    alignSelf: "center",
    paddingHorizontal: 22,
  },
  cabecera: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    borderBottomWidth: 1,
    paddingVertical: 9,
  },
  marca: {
    flexShrink: 1,
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: -1.1,
  },
  cuerpo: { paddingTop: 38, paddingBottom: 26 },
  seccion: { fontSize: 11, fontWeight: "900", letterSpacing: 1.8 },
  titulo: {
    fontSize: 34,
    lineHeight: 41,
    fontWeight: "900",
    letterSpacing: -1.3,
    marginTop: 6,
  },
  descripcion: { fontSize: 15, lineHeight: 22, marginTop: 10 },
  negrita: { fontWeight: "700" },
  aviso: {
    fontSize: 14,
    lineHeight: 20,
    padding: 14,
    marginTop: 18,
    borderRadius: 12,
  },
  campos: { gap: 19, marginTop: 28 },
  ayuda: { alignItems: "flex-end", marginTop: 2 },
  enlace: { minHeight: 44, justifyContent: "center", paddingVertical: 6 },
  enlaceTexto: { fontWeight: "700", fontSize: 14, textAlign: "center" },
  error: { fontSize: 14, lineHeight: 20, marginTop: 12, fontWeight: "600" },
  boton: {
    minHeight: 54,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    padding: 14,
    marginTop: 18,
  },
  botonTexto: { fontWeight: "800", fontSize: 16, textAlign: "center" },
  presionado: { opacity: 0.75, transform: [{ scale: 0.99 }] },
  inactivo: { opacity: 0.55 },
  acciones: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-around",
    flexWrap: "wrap",
    columnGap: 16,
  },
  alternativa: {
    borderTopWidth: 1,
    marginTop: 25,
    paddingTop: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    columnGap: 6,
  },
  pregunta: { fontSize: 14 },
  infoDesarrollo: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    marginBottom: 16,
  },
  pie: { marginTop: "auto", alignItems: "center", paddingBottom: 12 },
});
