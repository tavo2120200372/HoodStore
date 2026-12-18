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
import { useHideTabBarOnScroll } from "../../context/TabBarScrollContext";
import { useTema } from "../../context/ThemeContext";

export default function CarritoScreen() {
  const { scrollProps } = useHideTabBarOnScroll();
  const {
    items,
    cantidadTotal,
    subtotal,
    aumentarCantidad,
    disminuirCantidad,
    eliminarProducto,
  } = useCarrito();
  const { colores } = useTema();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colores.fondo }]}
      edges={[]}
    >
      <View style={styles.encabezado}>
        <Text style={[styles.titulo, { color: colores.texto }]}>Mi bolsa</Text>
        <Text style={[styles.subtitulo, { color: colores.textoSecundario }]}>
          {cantidadTotal} artículos en tu bolsa
        </Text>
      </View>

      <FlatList
        {...scrollProps}
        data={items}
        keyExtractor={(item) => item.clave}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.vacio}>
            <Text style={[styles.textoVacio, { color: colores.texto }]}>
              Tu bolsa está vacía
            </Text>
            <Text
              style={[
                styles.descripcionVacio,
                { color: colores.textoSecundario },
              ]}
            >
              Explora nuestro catálogo y agrega tus productos favoritos.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[styles.producto, { borderBottomColor: colores.borde }]}>
            <Image
              source={item.producto.imagen}
              style={styles.imagen}
              resizeMode="contain"
              accessibilityLabel={item.producto.nombre}
            />
            <View style={styles.informacion}>
              <Text
                style={[styles.categoria, { color: colores.textoSecundario }]}
              >
                {item.producto.categoria}
              </Text>
              <Text
                style={[styles.nombre, { color: colores.texto }]}
                numberOfLines={2}
              >
                {item.producto.nombre}
              </Text>
              {item.talla && (
                <Text style={[styles.tallaCarrito, { color: colores.azul }]}>
                  Talla: {item.talla}
                </Text>
              )}
              <Text style={[styles.precio, { color: colores.texto }]}>
                ${item.producto.precio.toLocaleString("es-MX")} MXN
              </Text>
              <View style={styles.controles}>
                <Pressable
                  style={[
                    styles.botonCantidad,
                    {
                      borderColor: colores.borde,
                      backgroundColor: colores.superficie,
                    },
                    item.cantidad === 1 && styles.botonDeshabilitado,
                  ]}
                  disabled={item.cantidad === 1}
                  onPress={() => disminuirCantidad(item.clave)}
                  accessibilityRole="button"
                  accessibilityLabel={`Disminuir cantidad de ${item.producto.nombre}`}
                >
                  <Text style={[styles.simbolo, { color: colores.texto }]}>
                    −
                  </Text>
                </Pressable>
                <Text style={[styles.cantidad, { color: colores.texto }]}>
                  {item.cantidad}
                </Text>
                <Pressable
                  style={[
                    styles.botonCantidad,
                    {
                      borderColor: colores.borde,
                      backgroundColor: colores.superficie,
                    },
                  ]}
                  onPress={() => aumentarCantidad(item.clave)}
                  accessibilityRole="button"
                  accessibilityLabel={`Aumentar cantidad de ${item.producto.nombre}`}
                >
                  <Text style={[styles.simbolo, { color: colores.texto }]}>
                    +
                  </Text>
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
        <View
          style={[
            styles.resumen,
            {
              borderTopColor: colores.borde,
              backgroundColor: colores.superficie,
            },
          ]}
        >
          <View style={styles.filaResumen}>
            <Text style={[styles.totalTexto, { color: colores.texto }]}>
              Subtotal
            </Text>
            <Text style={[styles.totalPrecio, { color: colores.texto }]}>
              ${subtotal.toLocaleString("es-MX")} MXN
            </Text>
          </View>
          <Text style={[styles.nota, { color: colores.textoSecundario }]}>
            Envío e impuestos adicionales no calculados.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  encabezado: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  titulo: { fontSize: 30, fontWeight: "bold" },
  subtitulo: { fontSize: 14, marginTop: 8 },
  lista: { paddingHorizontal: 20, paddingVertical: 20, flexGrow: 1 },
  producto: {
    flexDirection: "row",
    marginBottom: 22,
    paddingBottom: 20,
    borderBottomWidth: 1,
  },
  imagen: { width: 105, height: 140, borderRadius: 12 },
  informacion: { flex: 1, paddingLeft: 16 },
  categoria: { fontSize: 12 },
  nombre: { fontSize: 16, fontWeight: "600", marginTop: 6 },
  tallaCarrito: { fontSize: 13, fontWeight: "600", marginTop: 6 },
  precio: { fontSize: 15, fontWeight: "bold", marginTop: 10 },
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
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  botonDeshabilitado: { opacity: 0.35 },
  simbolo: { fontSize: 20, fontWeight: "500" },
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
  textoEliminar: { fontSize: 13, color: "#E66F6A", fontWeight: "500" },
  vacio: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  textoVacio: { fontSize: 20, fontWeight: "bold", textAlign: "center" },
  descripcionVacio: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 12,
    lineHeight: 22,
  },
  resumen: { padding: 20, borderTopWidth: 1 },
  filaResumen: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalTexto: { fontSize: 18, fontWeight: "600" },
  totalPrecio: { fontSize: 20, fontWeight: "bold" },
  nota: { fontSize: 12, marginTop: 12 },
});
