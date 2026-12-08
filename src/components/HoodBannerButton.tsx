import { useRef, useState } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

type HoodBannerButtonProps = {
  label?: string;
  onPress: () => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

/** Botón editorial reutilizable de HoodStore, con efecto de pulsación. */
export default function HoodBannerButton({
  label = "DESCUBRIR",
  onPress,
  accessibilityLabel,
  style,
}: HoodBannerButtonProps) {
  const escala = useRef(new Animated.Value(1)).current;
  const [presionado, setPresionado] = useState(false);

  const animarPresion = (valor: number) => {
    Animated.spring(escala, {
      toValue: valor,
      useNativeDriver: true,
      speed: 28,
      bounciness: 4,
    }).start();
  };

  return (
    <Animated.View
      style={[
        styles.contenedorAnimado,
        style,
        { transform: [{ scale: escala }] },
      ]}
    >
      <Pressable
        onPress={onPress}
        onPressIn={() => {
          setPresionado(true);
          animarPresion(0.94);
        }}
        onPressOut={() => {
          setPresionado(false);
          animarPresion(1);
        }}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        hitSlop={8}
        style={styles.boton}
      >
        <View
          pointerEvents="none"
          style={[styles.fondoInclinado, presionado && styles.fondoPresionado]}
        />

        <View pointerEvents="none" style={styles.contenido}>
          <Text
            style={styles.texto}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
          >
            {label}
          </Text>

          <View style={styles.flecha}>
            <View style={styles.flechaLinea} />
            <View style={styles.flechaPunta} />
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  contenedorAnimado: {
    width: "100%",
    height: "100%",
  },
  boton: {
    width: "100%",
    height: "100%",
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  fondoInclinado: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 7,
    right: 7,
    backgroundColor: "#0657F7",
    transform: [{ skewX: "-20deg" }],
  },
  fondoPresionado: {
    backgroundColor: "#0035BE",
  },
  contenido: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 14,
    gap: 8,
  },
  texto: {
    fontSize: 15,
    fontWeight: "900",
    fontStyle: "italic",
    letterSpacing: 0.5,
    color: "#FFFFFF",
  },
  flecha: {
    width: 25,
    height: 20,
    position: "relative",
    justifyContent: "center",
  },
  flechaLinea: {
    height: 2,
    width: 23,
    backgroundColor: "#FFFFFF",
  },
  flechaPunta: {
    position: "absolute",
    right: 0,
    width: 11,
    height: 11,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: "#FFFFFF",
    transform: [{ rotate: "45deg" }],
  },
});
