import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTema, type ModoTema } from "../context/ThemeContext";

const opciones: { valor: ModoTema; titulo: string }[] = [
  { valor: "claro", titulo: "Claro" },
  { valor: "oscuro", titulo: "Oscuro" },
  { valor: "sistema", titulo: "Automático" },
];

export default function HoodThemeSelector() {
  const { modo, colores, cargado, cambiarModo } = useTema();

  return (
    <View style={[styles.contenedor, { backgroundColor: colores.superficie }]}>
      <Text style={[styles.titulo, { color: colores.texto }]}>Apariencia</Text>
      <Text style={[styles.descripcion, { color: colores.textoSecundario }]}>
        Elige cómo quieres ver HoodStore.
      </Text>
      <View style={styles.fila}>
        {opciones.map((opcion) => {
          const seleccionada = modo === opcion.valor;
          return (
            <Pressable
              key={opcion.valor}
              accessibilityRole="radio"
              accessibilityLabel={`Tema ${opcion.titulo}`}
              accessibilityState={{ selected: seleccionada, disabled: !cargado }}
              disabled={!cargado}
              onPress={() => cambiarModo(opcion.valor)}
              style={({ pressed }) => [
                styles.boton,
                {
                  borderColor: seleccionada ? colores.azul : colores.borde,
                  backgroundColor: seleccionada ? colores.azulSuave : colores.fondo,
                  opacity: pressed ? 0.75 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.textoBoton,
                  { color: seleccionada ? colores.azul : colores.texto },
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {opcion.titulo}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    borderRadius: 16,
    padding: 16,
    gap: 9,
  },
  titulo: { fontSize: 17, fontWeight: "800" },
  descripcion: { fontSize: 12, marginBottom: 5 },
  fila: { flexDirection: "row", gap: 7 },
  boton: {
    flex: 1,
    minHeight: 42,
    paddingHorizontal: 5,
    borderWidth: 1,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  textoBoton: { fontSize: 11, fontWeight: "800" },
});
