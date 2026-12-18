import { BottomTabBar, type BottomTabBarProps } from "expo-router/js-tabs";
import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTabBarScroll } from "../context/TabBarScrollContext";

export default function HoodAnimatedTabBar(props: BottomTabBarProps) {
  const { oculta } = useTabBarScroll();
  const insets = useSafeAreaInsets();
  const desplazamiento = useRef(new Animated.Value(0)).current;
  const altura = 66 + Math.max(insets.bottom, 8);

  useEffect(() => {
    const animacion = Animated.timing(desplazamiento, {
      toValue: oculta ? altura + 2 : 0,
      duration: oculta ? 220 : 260,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });

    animacion.start();
    return () => animacion.stop();
  }, [altura, oculta, desplazamiento]);

  return (
    <Animated.View
      pointerEvents={oculta ? "none" : "auto"}
      style={[
        styles.barraFlotante,
        { transform: [{ translateY: desplazamiento }] },
      ]}
    >
      <BottomTabBar {...props} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  barraFlotante: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 20,
  },
});
