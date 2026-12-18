import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ProductoCard from "../../components/ProductoCard";
import { useHideTabBarOnScroll } from "../../context/TabBarScrollContext";
import { useTema } from "../../context/ThemeContext";
import { categorias, productos } from "../../data/productos";

type Orden = "catalogo" | "menor" | "mayor" | "nombre";
type RangoPrecio = "todos" | "hasta499" | "500a999" | "1000a1999" | "desde2000";
type Panel = "precio" | "orden" | null;

const opcionesOrden: { valor: Orden; titulo: string }[] = [
  { valor: "catalogo", titulo: "Orden del catálogo" },
  { valor: "menor", titulo: "Precio: menor a mayor" },
  { valor: "mayor", titulo: "Precio: mayor a menor" },
  { valor: "nombre", titulo: "Nombre: A a Z" },
];

const opcionesPrecio: { valor: RangoPrecio; titulo: string }[] = [
  { valor: "todos", titulo: "Todos los precios" },
  { valor: "hasta499", titulo: "Menos de $500" },
  { valor: "500a999", titulo: "$500 a $999" },
  { valor: "1000a1999", titulo: "$1,000 a $1,999" },
  { valor: "desde2000", titulo: "$2,000 o más" },
];

const normalizar = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

const coincidePrecio = (precio: number, rango: RangoPrecio) => {
  switch (rango) {
    case "hasta499":
      return precio < 500;
    case "500a999":
      return precio >= 500 && precio < 1000;
    case "1000a1999":
      return precio >= 1000 && precio < 2000;
    case "desde2000":
      return precio >= 2000;
    default:
      return true;
  }
};

export default function CatalogoScreen() {
  const { scrollProps } = useHideTabBarOnScroll();
  const { colores, oscuro } = useTema();
  const { categoria, etiqueta } = useLocalSearchParams<{
    categoria?: string;
    etiqueta?: string;
  }>();
  const soloNuevos = etiqueta === "NUEVO";
  const [busqueda, setBusqueda] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [rangoPrecio, setRangoPrecio] = useState<RangoPrecio>("todos");
  const [orden, setOrden] = useState<Orden>("catalogo");
  const [panel, setPanel] = useState<Panel>(null);

  useEffect(() => {
    if (soloNuevos) {
      setCategoriaActiva("Todos");
      setBusqueda("");
      setRangoPrecio("todos");
      setOrden("catalogo");
    } else if (
      typeof categoria === "string" &&
      categorias.some((cat) => cat === categoria)
    ) {
      setCategoriaActiva(categoria);
    }
  }, [categoria, soloNuevos]);

  const resultados = useMemo(() => {
    const consulta = normalizar(busqueda);

    const filtrados = productos.filter((producto) => {
      const contenido = normalizar(
        `${producto.nombre} ${producto.marca} ${producto.categoria}`,
      );
      const cumpleTexto = contenido.includes(consulta);
      const cumpleCategoria =
        categoriaActiva === "Todos" || producto.categoria === categoriaActiva;
      const cumplePrecio = coincidePrecio(producto.precio, rangoPrecio);
      const cumpleEtiqueta = !soloNuevos || producto.etiqueta === "NUEVO";

      return cumpleTexto && cumpleCategoria && cumplePrecio && cumpleEtiqueta;
    });

    switch (orden) {
      case "menor":
        filtrados.sort((a, b) => a.precio - b.precio);
        break;
      case "mayor":
        filtrados.sort((a, b) => b.precio - a.precio);
        break;
      case "nombre":
        filtrados.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
        break;
    }

    return filtrados;
  }, [busqueda, categoriaActiva, rangoPrecio, orden, soloNuevos]);

  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoriaActiva("Todos");
    setRangoPrecio("todos");
    setOrden("catalogo");
    setPanel(null);
    if (soloNuevos) {
      router.setParams({ etiqueta: "", categoria: "Todos" });
    }
    Keyboard.dismiss();
  };

  const abrirPanel = (tipo: Exclude<Panel, null>) => {
    Keyboard.dismiss();
    setPanel(tipo);
  };

  const opcionesVisibles = panel === "precio" ? opcionesPrecio : opcionesOrden;

  return (
    <SafeAreaView
      style={[styles.pagina, { backgroundColor: colores.fondo }]}
      edges={[]}
    >
      <View style={styles.cabecera}>
        <Text style={[styles.titulo, { color: colores.texto }]}>
          {soloNuevos ? "Novedades." : "Nuestro catálogo."}
        </Text>
        <Text style={[styles.subtitulo, { color: colores.textoSecundario }]}>
          {soloNuevos
            ? "Todas las prendas nuevas, en un solo lugar."
            : "Descubre piezas para tu próximo look."}
        </Text>

        {soloNuevos && (
          <View
            style={[
              styles.avisoNovedades,
              { backgroundColor: colores.azulSuave },
            ]}
          >
            <Text style={[styles.avisoNovedadesTexto, { color: colores.azul }]}>
              ETIQUETA: NUEVO
            </Text>
            <Pressable
              onPress={() =>
                router.setParams({ etiqueta: "", categoria: "Todos" })
              }
              accessibilityRole="button"
              accessibilityLabel="Mostrar todos los productos"
              style={({ pressed }) => [
                styles.mostrarTodos,
                pressed && { opacity: 0.65 },
              ]}
            >
              <Text
                style={[styles.mostrarTodosTexto, { color: colores.texto }]}
              >
                VER TODO
              </Text>
            </Pressable>
          </View>
        )}

        <View
          style={[
            styles.buscadorContenedor,
            {
              backgroundColor: colores.superficieElevada,
              borderWidth: 1,
              borderColor: colores.borde,
            },
          ]}
        >
          <TextInput
            style={[styles.buscador, { color: colores.texto }]}
            value={busqueda}
            onChangeText={setBusqueda}
            placeholder="Buscar productos o marcas"
            placeholderTextColor={colores.textoSecundario}
            returnKeyType="search"
            autoCorrect={false}
            accessibilityLabel="Buscar productos o marcas"
          />
          {busqueda.length > 0 && (
            <Pressable
              onPress={() => setBusqueda("")}
              style={styles.borrarBusqueda}
              accessibilityRole="button"
              accessibilityLabel="Borrar búsqueda"
            >
              <Text style={[styles.borrarTexto, { color: colores.azul }]}>
                Borrar
              </Text>
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categorias}
          keyboardShouldPersistTaps="handled"
        >
          {categorias.map((cat) => {
            const activa = categoriaActiva === cat;

            return (
              <Pressable
                key={cat}
                onPress={() => setCategoriaActiva(cat)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: colores.superficie,
                    borderColor: colores.borde,
                  },
                  activa && styles.chipActivo,
                  activa && {
                    backgroundColor: oscuro ? colores.azulSuave : "#1E2030",
                    borderColor: oscuro ? colores.azul : "#1E2030",
                  },
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected: activa }}
              >
                <Text
                  style={[
                    styles.chipTexto,
                    { color: colores.textoSecundario },
                    activa && styles.chipTextoActivo,
                    activa && { color: oscuro ? colores.azul : "#FFFFFF" },
                  ]}
                >
                  {cat}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.controles}>
          <Text style={[styles.total, { color: colores.textoSecundario }]}>
            {resultados.length}{" "}
            {resultados.length === 1 ? "PRODUCTO" : "PRODUCTOS"}
          </Text>

          <View style={styles.acciones}>
            <Pressable
              onPress={() => abrirPanel("precio")}
              style={[
                styles.accion,
                {
                  backgroundColor: colores.superficie,
                  borderColor: colores.borde,
                },
                rangoPrecio !== "todos" && styles.accionActiva,
                rangoPrecio !== "todos" && {
                  backgroundColor: colores.azulSuave,
                  borderColor: colores.azul,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Filtrar por precio"
            >
              <Text
                style={[
                  styles.accionTexto,
                  { color: colores.texto },
                  rangoPrecio !== "todos" && styles.accionTextoActivo,
                  rangoPrecio !== "todos" && { color: colores.azul },
                ]}
              >
                PRECIO
              </Text>
            </Pressable>
            <Pressable
              onPress={() => abrirPanel("orden")}
              style={[
                styles.accion,
                {
                  backgroundColor: colores.superficie,
                  borderColor: colores.borde,
                },
                orden !== "catalogo" && styles.accionActiva,
                orden !== "catalogo" && {
                  backgroundColor: colores.azulSuave,
                  borderColor: colores.azul,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Ordenar productos"
            >
              <Text
                style={[
                  styles.accionTexto,
                  { color: colores.texto },
                  orden !== "catalogo" && styles.accionTextoActivo,
                  orden !== "catalogo" && { color: colores.azul },
                ]}
              >
                ORDENAR
              </Text>
            </Pressable>
          </View>
        </View>

        {(rangoPrecio !== "todos" || orden !== "catalogo") && (
          <Text
            style={[styles.filtrosActuales, { color: colores.azul }]}
            numberOfLines={1}
          >
            {[
              rangoPrecio !== "todos"
                ? opcionesPrecio.find((op) => op.valor === rangoPrecio)?.titulo
                : null,
              orden !== "catalogo"
                ? opcionesOrden.find((op) => op.valor === orden)?.titulo
                : null,
            ]
              .filter(Boolean)
              .join("  ·  ")}
          </Text>
        )}
      </View>

      <FlatList
        {...scrollProps}
        data={resultados}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductoCard producto={item} />}
        columnWrapperStyle={styles.fila}
        contentContainerStyle={styles.lista}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.vacio}>
            <Text style={[styles.vacioTitulo, { color: colores.texto }]}>
              Sin resultados
            </Text>
            <Text
              style={[styles.vacioTexto, { color: colores.textoSecundario }]}
            >
              Prueba con otra búsqueda o cambia los filtros.
            </Text>
            <Pressable
              onPress={limpiarFiltros}
              style={[styles.limpiar, { backgroundColor: colores.azul }]}
              accessibilityRole="button"
            >
              <Text style={styles.limpiarTexto}>LIMPIAR FILTROS</Text>
            </Pressable>
          </View>
        }
      />

      <Modal
        visible={panel !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setPanel(null)}
      >
        <View style={styles.modalBase}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setPanel(null)}
            accessibilityRole="button"
            accessibilityLabel="Cerrar opciones"
          />
          <View style={[styles.panel, { backgroundColor: colores.superficie }]}>
            <Text style={[styles.panelEyebrow, { color: colores.azul }]}>
              HOODSTORE / FILTROS
            </Text>
            <Text style={[styles.panelTitulo, { color: colores.texto }]}>
              {panel === "precio" ? "Rango de precio" : "Ordenar productos"}
            </Text>
            {opcionesVisibles.map((opcion) => {
              const seleccionada =
                panel === "precio"
                  ? rangoPrecio === opcion.valor
                  : orden === opcion.valor;

              return (
                <Pressable
                  key={opcion.valor}
                  style={[
                    styles.opcion,
                    {
                      backgroundColor: colores.superficieElevada,
                      borderColor: colores.borde,
                    },
                    seleccionada && styles.opcionSeleccionada,
                    seleccionada && {
                      backgroundColor: colores.azulSuave,
                      borderColor: colores.azul,
                    },
                  ]}
                  onPress={() => {
                    if (panel === "precio") {
                      setRangoPrecio(opcion.valor as RangoPrecio);
                    } else {
                      setOrden(opcion.valor as Orden);
                    }
                    setPanel(null);
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: seleccionada }}
                >
                  <Text
                    style={[
                      styles.opcionTexto,
                      { color: colores.texto },
                      seleccionada && styles.opcionTextoSeleccionada,
                      seleccionada && { color: colores.azul },
                    ]}
                  >
                    {opcion.titulo}
                  </Text>
                </Pressable>
              );
            })}
            <Pressable
              style={styles.cerrar}
              onPress={() => setPanel(null)}
              accessibilityRole="button"
            >
              <Text
                style={[styles.cerrarTexto, { color: colores.textoSecundario }]}
              >
                CERRAR
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pagina: { flex: 1, backgroundColor: "#FAFAF8" },
  cabecera: {
    paddingHorizontal: 18,
    paddingTop: 7,
    paddingBottom: 5,
  },
  eyebrow: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.7,
    color: "#5666E9",
  },
  titulo: {
    fontSize: 31,
    fontWeight: "900",
    letterSpacing: -1.1,
    color: "#15161A",
    marginTop: 4,
  },
  subtitulo: {
    fontSize: 12,
    color: "#737681",
    marginTop: 3,
  },
  avisoNovedades: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    paddingVertical: 7,
    paddingHorizontal: 10,
    backgroundColor: "#EFF0FF",
    borderRadius: 8,
  },
  avisoNovedadesTexto: {
    color: "#5666E9",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  mostrarTodos: { paddingVertical: 4, paddingHorizontal: 7 },
  mostrarTodosTexto: {
    color: "#17181D",
    fontSize: 10,
    fontWeight: "800",
  },
  buscadorContenedor: {
    height: 46,
    marginTop: 12,
    marginBottom: 10,
    borderRadius: 10,
    backgroundColor: "#F0F0F3",
    flexDirection: "row",
    alignItems: "center",
  },
  buscador: {
    flex: 1,
    height: "100%",
    minWidth: 0,
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#191A20",
  },
  borrarBusqueda: { paddingHorizontal: 12, paddingVertical: 10 },
  borrarTexto: { fontSize: 11, fontWeight: "700", color: "#5666E9" },
  categorias: { gap: 8, paddingBottom: 4 },
  chip: {
    borderWidth: 1,
    borderColor: "#E1E2E6",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 9,
  },
  chipActivo: { backgroundColor: "#1E2030", borderColor: "#1E2030" },
  chipTexto: { fontSize: 12, fontWeight: "700", color: "#565862" },
  chipTextoActivo: { color: "#FFFFFF" },
  controles: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    rowGap: 8,
    marginTop: 9,
  },
  total: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.6,
    color: "#5A5B63",
  },
  acciones: { flexDirection: "row", gap: 7 },
  accion: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: "#DEE0E6",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
  },
  accionActiva: { backgroundColor: "#E7E9FD", borderColor: "#5666E9" },
  accionTexto: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.4,
    color: "#32343C",
  },
  accionTextoActivo: { color: "#3546B3" },
  filtrosActuales: {
    color: "#5666E9",
    fontSize: 11,
    marginTop: 8,
  },
  lista: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 24,
    flexGrow: 1,
  },
  fila: { justifyContent: "space-between" },
  vacio: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 22,
    paddingTop: 75,
  },
  vacioTitulo: { fontSize: 24, fontWeight: "800", color: "#18191C" },
  vacioTexto: {
    marginTop: 9,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 21,
    color: "#777985",
  },
  limpiar: {
    backgroundColor: "#1E2030",
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 24,
  },
  limpiarTexto: { fontSize: 11, fontWeight: "800", color: "#FFFFFF" },
  modalBase: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.42)",
  },
  panel: {
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    backgroundColor: "#FAFAF8",
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 30,
  },
  panelEyebrow: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.4,
    color: "#5666E9",
  },
  panelTitulo: {
    fontSize: 23,
    fontWeight: "900",
    color: "#17181D",
    marginTop: 6,
    marginBottom: 18,
  },
  opcion: {
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E4E5E8",
  },
  opcionSeleccionada: {
    backgroundColor: "#E7E9FD",
    borderColor: "#5666E9",
  },
  opcionTexto: { fontSize: 14, color: "#292B34", fontWeight: "600" },
  opcionTextoSeleccionada: { color: "#3546B3", fontWeight: "800" },
  cerrar: { alignItems: "center", paddingTop: 14, paddingBottom: 4 },
  cerrarTexto: {
    fontSize: 11,
    letterSpacing: 1,
    fontWeight: "800",
    color: "#777985",
  },
});
