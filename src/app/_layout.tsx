import { AuthProvider } from "../context/AuthContext";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { CarritoProvider } from "../context/CarritoContext";
import { FavoritosProvider } from "../context/FavoritosContext";
import { TemaProvider, useTema } from "../context/ThemeContext";

function Navegacion() {
  const { oscuro, colores } = useTema();

  return (
    <>
      <StatusBar style={oscuro ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colores.fondo },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="producto/[id]" />
        <Stack.Screen name="coleccion/portada" />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <TemaProvider>
      <CarritoProvider>
        <FavoritosProvider>
          <AuthProvider>
            <Navegacion />
          </AuthProvider>
        </FavoritosProvider>
      </CarritoProvider>
    </TemaProvider>
  );
}
