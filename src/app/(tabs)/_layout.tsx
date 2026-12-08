import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";
import HoodHamburgerMenu from "../../components/HoodHamburgerMenu";

export default function TabLayout() {
  return (
    <View style={styles.contenedor}>
      <HoodHamburgerMenu />
      <Tabs
        tabBar={() => null}
        screenOptions={{ headerShown: false, tabBarHideOnKeyboard: true }}
      >
        <Tabs.Screen name="index" options={{ title: "Inicio" }} />
        <Tabs.Screen name="explore" options={{ title: "Catálogo" }} />
        <Tabs.Screen name="carrito" options={{ title: "Carrito" }} />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: "#FAFAF8" },
});
