import { useRef } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from "react-native";

type HoodSneakerButtonProps = {
  onPress: () => void;
  label?: string;
  style?: StyleProp<ViewStyle>;
};

/** CTA reutilizable y animado; el texto y la flecha no forman parte del JPG. */
export default function HoodSneakerButton({
  onPress,
  label = "VER SNEAKERS",
  style,
}: HoodSneakerButtonProps) {
  const escala = useRef(new Animated.Value(1)).current;

  const animar = (valor: number) => {
    Animated.spring(escala, {
      toValue: valor,
      speed: 26,
      bounciness: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[styles.animado, style, { transform: [{ scale: escala }] }]}
    >
      <Pressable
        onPress={onPress}
        onPressIn={() => animar(0.94)}
        onPressOut={() => animar(1)}
        accessibilityRole="button"
        accessibilityLabel={label}
        hitSlop={8}
        style={({ pressed }) => [styles.boton, pressed && styles.presionado]}
      >
        <Text
          style={styles.texto}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.75}
        >
          {label}
        </Text>
        <Text style={styles.flecha} accessible={false}>
          →
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  animado: { flexShrink: 0 },
  boton: {
    backgroundColor: "#FFFFFF",
    minHeight: 28,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  presionado: { backgroundColor: "#DCE9FF" },
  texto: {
    flexShrink: 1,
    color: "#17181D",
    fontWeight: "900",
    fontStyle: "italic",
    fontSize: 11.5,
    letterSpacing: -0.45,
    includeFontPadding: false,
  },
  flecha: {
    color: "#17181D",
    fontWeight: "900",
    fontSize: 19,
    lineHeight: 22,
    includeFontPadding: false,
  },
});
