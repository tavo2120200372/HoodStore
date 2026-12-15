import { Check } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTema, type ModoTema } from "../context/ThemeContext";

const opciones: {
  valor: ModoTema;
  titulo: string;
  descripcion: string;
}[] = [
  {
    valor: "claro",
    titulo: "Claro",
    descripcion: "Fondo claro y detalles azules.",
  },
  {
    valor: "oscuro",
    titulo: "Oscuro",
    descripcion: "Tonos carbón y alto contraste.",
  },
  {
    valor: "sistema",
    titulo: "Automático",
    descripcion: "Usar la apariencia del dispositivo.",
  },
];

export default function HoodThemeSelector() {
  const { modo, colores, cargado, cambiarModo } = useTema();

  return (
    <View style={styles.contenedor} accessibilityRole="radiogroup">
      {opciones.map((opcion) => {
        const seleccionada = modo === opcion.valor;

        return (
          <Pressable
            key={opcion.valor}
            accessibilityRole="radio"
            accessibilityLabel={`Apariencia ${opcion.titulo}`}
            accessibilityState={{ selected: seleccionada, disabled: !cargado }}
            disabled={!cargado}
            onPress={() => cambiarModo(opcion.valor)}
            style={({ pressed }) => [
              styles.opcion,
              {
                backgroundColor: seleccionada
                  ? colores.azulSuave
                  : colores.superficie,
                borderColor: seleccionada ? colores.azul : colores.borde,
                opacity: pressed ? 0.78 : cargado ? 1 : 0.6,
              },
            ]}
          >
            <View style={styles.textos}>
              <Text style={[styles.nombre, { color: colores.texto }]}>
                {opcion.titulo}
              </Text>
              <Text
                style={[styles.descripcion, { color: colores.textoSecundario }]}
              >
                {opcion.descripcion}
              </Text>
            </View>
            <View
              style={[
                styles.casilla,
                {
                  borderColor: seleccionada ? colores.azul : colores.borde,
                  backgroundColor: seleccionada
                    ? colores.azul
                    : colores.superficie,
                },
              ]}
            >
              {seleccionada && (
                <Check color="#FFFFFF" size={15} strokeWidth={3} />
              )}
            </View>
          </Pressable>
        );
      })}
      <Text style={[styles.nota, { color: colores.textoSecundario }]}>
        Tu preferencia se guarda en este dispositivo.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    gap: 9,
    paddingTop: 10,
    paddingBottom: 4,
  },
  opcion: {
    minHeight: 65,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderWidth: 1,
    borderRadius: 12,
    gap: 10,
  },
  textos: { flex: 1, gap: 3 },
  nombre: { fontSize: 14, fontWeight: "700" },
  descripcion: { fontSize: 11, lineHeight: 16 },
  casilla: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    borderWidth: 1.5,
  },
  nota: { fontSize: 11, lineHeight: 16, marginTop: 3 },
});
