import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useCarrito } from "../../context/CarritoContext";

export default function CarritoScreen() {
  const {
    items,
    cantidadTotal,
    subtotal,
    aumentarCantidad,
    disminuirCantidad,
    eliminarProducto,
  } = useCarrito();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.encabezado}>
        <Text style={styles.titulo}>Mi carrito</Text>

        <Text style={styles.subtitulo}>
          {cantidadTotal} artículos en tu carrito
        </Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.clave}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <View style={styles.vacio}>
            <Text style={styles.textoVacio}>Tu carrito está vacío</Text>

            <Text style={styles.descripcionVacio}>
              Explora nuestro catálogo y agrega tus productos favoritos.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.producto}>
            <Image
              source={item.producto.imagen}
              style={styles.imagen}
              resizeMode="cover"
              accessibilityLabel={item.producto.nombre}
            />

            <View style={styles.informacion}>
              <Text style={styles.categoria}>{item.producto.categoria}</Text>

              <Text style={styles.nombre} numberOfLines={2}>
                {item.producto.nombre}
              </Text>

              {item.talla && (
                <Text style={styles.tallaCarrito}>Talla: {item.talla}</Text>
              )}

              <Text style={styles.precio}>
                ${item.producto.precio.toLocaleString("es-MX")} MXN
              </Text>

              <View style={styles.controles}>
                <Pressable
                  style={[
                    styles.botonCantidad,
                    item.cantidad === 1 && styles.botonDeshabilitado,
                  ]}
                  disabled={item.cantidad === 1}
                  onPress={() => disminuirCantidad(item.clave)}
                  accessibilityRole="button"
                  accessibilityLabel={`Disminuir cantidad de ${item.producto.nombre}`}
                >
                  <Text style={styles.simbolo}>−</Text>
                </Pressable>

                <Text style={styles.cantidad}>{item.cantidad}</Text>

                <Pressable
                  style={styles.botonCantidad}
                  onPress={() => aumentarCantidad(item.clave)}
                  accessibilityRole="button"
                  accessibilityLabel={`Aumentar cantidad de ${item.producto.nombre}`}
                >
                  <Text style={styles.simbolo}>+</Text>
                </Pressable>
              </View>

              <Pressable
                style={styles.botonEliminar}
                onPress={() => eliminarProducto(item.clave)}
                accessibilityRole="button"
                accessibilityLabel={`Eliminar ${item.producto.nombre} del carrito`}
              >
                <Text style={styles.textoEliminar}>Eliminar</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      {items.length > 0 && (
        <View style={styles.resumen}>
          <View style={styles.filaResumen}>
            <Text style={styles.totalTexto}>Subtotal</Text>

            <Text style={styles.totalPrecio}>
              ${subtotal.toLocaleString("es-MX")} MXN
            </Text>
          </View>

          <Text style={styles.nota}>
            Envío e impuestos adicionales no calculados.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tallaCarrito: {
    fontSize: 13,
    fontWeight: "600",
    color: "#5666E9",
    marginTop: 6,
  },
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  encabezado: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#111111",
  },
  subtitulo: {
    fontSize: 14,
    color: "#777777",
    marginTop: 8,
  },
  lista: {
    padding: 20,
    flexGrow: 1,
  },
  producto: {
    flexDirection: "row",
    marginBottom: 22,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  imagen: {
    width: 105,
    height: 140,
    borderRadius: 12,
  },
  informacion: {
    flex: 1,
    paddingLeft: 16,
  },
  categoria: {
    fontSize: 12,
    color: "#888888",
  },
  nombre: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111111",
    marginTop: 6,
  },
  precio: {
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 10,
  },
  controles: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
    gap: 12,
  },
  botonCantidad: {
    width: 34,
    height: 34,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  botonDeshabilitado: {
    opacity: 0.35,
  },
  simbolo: {
    fontSize: 20,
    fontWeight: "500",
    color: "#111111",
  },
  cantidad: {
    fontSize: 16,
    fontWeight: "600",
    minWidth: 20,
    textAlign: "center",
  },
  botonEliminar: {
    alignSelf: "flex-start",
    marginTop: 12,
    paddingVertical: 4,
  },
  textoEliminar: {
    fontSize: 13,
    color: "#B3261E",
    fontWeight: "500",
  },
  vacio: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  textoVacio: {
    fontSize: 20,
    fontWeight: "bold",
  },
  descripcionVacio: {
    fontSize: 14,
    color: "#777777",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 22,
  },
  resumen: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
  },
  filaResumen: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalTexto: {
    fontSize: 18,
    fontWeight: "600",
  },
  totalPrecio: {
    fontSize: 20,
    fontWeight: "bold",
  },
  nota: {
    fontSize: 12,
    color: "#888888",
    marginTop: 12,
  },
});
