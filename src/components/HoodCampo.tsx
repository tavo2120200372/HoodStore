import { useState, type Ref, type ComponentRef } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";
import { useTema } from "../context/ThemeContext";

type Props = TextInputProps & {
  titulo: string;
  secreto?: boolean;
  ref?: Ref<ComponentRef<typeof TextInput>>;
};

export default function HoodCampo({
  titulo,
  secreto = false,
  ref,
  ...input
}: Props) {
  const { colores, oscuro } = useTema();
  const [visible, setVisible] = useState(false);
  const [activo, setActivo] = useState(false);
  const accion = visible ? "Ocultar" : "Mostrar";

  return (
    <View style={styles.campo}>
      <Text style={[styles.titulo, { color: colores.texto }]}>{titulo}</Text>
      <View
        style={[
          styles.caja,
          {
            backgroundColor: colores.superficie,
            borderColor: activo ? colores.azul : oscuro ? "#494B56" : "#CFD0D7",
          },
        ]}
      >
        <TextInput
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          {...input}
          ref={ref}
          style={[styles.entrada, { color: colores.texto }]}
          accessibilityLabel={titulo}
          placeholderTextColor={colores.textoSecundario}
          secureTextEntry={secreto && !visible}
          selectionColor={colores.azul}
          onFocus={() => setActivo(true)}
          onBlur={() => setActivo(false)}
        />
        {secreto && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${accion} ${titulo.toLowerCase()}`}
            onPress={() => setVisible((valor) => !valor)}
            style={({ pressed }) => [
              styles.accion,
              pressed && { opacity: 0.6 },
            ]}
          >
            <Text
              style={[
                styles.texto,
                { color: oscuro ? colores.azul : "#404FBD" },
              ]}
            >
              {accion}
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  campo: { gap: 8 },
  titulo: { fontSize: 14, fontWeight: "700" },
  caja: {
    borderWidth: 1.25,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  entrada: {
    minWidth: 0,
    minHeight: 52,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    flex: 1,
  },
  accion: {
    minHeight: 48,
    paddingLeft: 4,
    paddingRight: 14,
    justifyContent: "center",
  },
  texto: { fontSize: 13, fontWeight: "700" },
});
