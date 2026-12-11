import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { CarritoProvider } from "../context/CarritoContext";
import { FavoritosProvider } from "../context/FavoritosContext";

export default function RootLayout() {
  return (
    <CarritoProvider>
      <FavoritosProvider>
        <StatusBar style="dark" />

        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="producto/[id]" />
          <Stack.Screen name="coleccion/portada" />
        </Stack>
      </FavoritosProvider>
    </CarritoProvider>
  );
}
