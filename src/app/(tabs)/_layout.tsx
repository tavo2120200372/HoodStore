import { Tabs } from "expo-router";
import {
  Heart,
  House,
  Search,
  ShoppingBag,
  UserRound,
} from "lucide-react-native";
import { StyleSheet, View } from "react-native";
import HoodHeader from "../../components/HoodHeader";

const AZUL = "#5666E9";
const INACTIVO = "#85868E";

export default function TabLayout() {
  return (
    <View style={styles.contenedor}>
      <HoodHeader />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarActiveTintColor: AZUL,
          tabBarInactiveTintColor: INACTIVO,
          tabBarLabelStyle: styles.etiqueta,
          tabBarIconStyle: styles.icono,
          tabBarStyle: styles.barra,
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
    marginTop: 3,
  },
  icono: {
    marginTop: 2,
  },
});
