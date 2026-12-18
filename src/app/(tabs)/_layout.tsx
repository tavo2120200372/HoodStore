import { Tabs } from "expo-router";
import {
  Heart,
  House,
  Search,
  ShoppingBag,
  UserRound,
} from "lucide-react-native";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import HoodAnimatedTabBar from "../../components/HoodAnimatedTabBar";
import HoodHeader from "../../components/HoodHeader";
import { TabBarScrollProvider } from "../../context/TabBarScrollContext";
import { useTema } from "../../context/ThemeContext";

function TabLayoutContent() {
  const { colores, oscuro } = useTema();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.contenedor, { backgroundColor: colores.fondo }]}>
      <HoodHeader />
      <Tabs
        tabBar={(props) => <HoodAnimatedTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarActiveTintColor: colores.azul,
          tabBarInactiveTintColor: oscuro ? colores.textoSecundario : "#85868E",
          tabBarShowLabel: true,
          tabBarLabelPosition: "below-icon",
          tabBarLabelStyle: styles.etiqueta,
          tabBarIconStyle: styles.icono,
          tabBarStyle: [
            styles.barra,
            {
              backgroundColor: colores.superficie,
              borderTopColor: colores.borde,
              height: 66 + Math.max(insets.bottom, 8),
              paddingBottom: Math.max(insets.bottom, 8),
            },
          ],
          tabBarItemStyle: styles.item,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Inicio",
            tabBarIcon: ({ color }) => (
              <House size={23} strokeWidth={1.7} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{
            title: "Buscar",
            tabBarIcon: ({ color }) => (
              <Search size={23} strokeWidth={1.7} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="favoritos"
          options={{
            title: "Favoritos",
            tabBarIcon: ({ color }) => (
              <Heart size={23} strokeWidth={1.7} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="carrito"
          options={{
            title: "Bolsa",
            tabBarIcon: ({ color }) => (
              <ShoppingBag size={23} strokeWidth={1.7} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="perfil"
          options={{
            title: "Perfil",
            tabBarIcon: ({ color }) => (
              <UserRound size={23} strokeWidth={1.7} color={color} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

export default function TabLayout() {
  return (
    <TabBarScrollProvider>
      <TabLayoutContent />
    </TabBarScrollProvider>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "#FAFAF8",
  },
  barra: {
    backgroundColor: "#FFFFFF",
    borderTopColor: "#ECECF0",
    borderTopWidth: 1,
    paddingTop: 6,
    elevation: 0,
    shadowOpacity: 0,
  },
  item: {
    paddingHorizontal: 0,
  },
  etiqueta: {
    fontSize: 10,
    fontWeight: "600",
    marginTop: 0,
  },
  icono: {
    marginTop: 0,
  },
});
