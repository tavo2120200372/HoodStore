import { useRef, useState } from "react";
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import type { Producto } from "../data/productos";

const ANCHO_MAXIMO_TARJETA = 159;
const SEPARACION = 12;
const ALTO_PIE = 99;

const descripciones: Record<string, string> = {
  Sneakers: "Pisa fuerte, siempre.",
  Playeras: "Esenciales de tu estilo.",
  Sudaderas: "Capas con actitud.",
  Pantalones: "Muévete a tu manera.",
  Chamarras: "Marca la diferencia.",
  Accesorios: "Cada detalle cuenta.",
};

type Props = {
  categorias: readonly string[];
  productos: readonly Producto[];
  onSelect: (categoria: string) => void;
  onViewAll: () => void;
};

type CardProps = {
  categoria: string;
  producto?: Producto;
  ancho: number;
  onPress: () => void;
};

function CategoriaCard({ categoria, producto, ancho, onPress }: CardProps) {
  const escala = useRef(new Animated.Value(1)).current;

  const animar = (valor: number) => {
    Animated.spring(escala, {
      toValue: valor,
      useNativeDriver: true,
      speed: 24,
      bounciness: 3,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => animar(0.975)}
      onPressOut={() => animar(1)}
      accessibilityRole="button"
      accessibilityLabel={`Ver colección de ${categoria}`}
      style={{ width: ancho }}
    >
      <Animated.View
        style={[
          styles.tarjeta,
          { height: ancho + ALTO_PIE, transform: [{ scale: escala }] },
        ]}
      >
        {/* Foto cuadrada: sin bandas de relleno entre imagen y pie. */}
        <View style={[styles.fotoContenedor, { height: ancho }]}>
          {producto ? (
            <Image
              source={producto.imagen}
              style={styles.foto}
              resizeMode="contain"
              accessible={false}
            />
          ) : (
            <Text style={styles.sinFoto}>HOODSTORE</Text>
          )}
        </View>

        {/* Solo el pie lleva fondo negro, como en la referencia. */}
        <View style={styles.pieTarjeta}>
          <View>
            <Text
              style={styles.nombre}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {categoria}
            </Text>
            <Text style={styles.descripcion} numberOfLines={1}>
              {descripciones[categoria] ?? "Descubre tu estilo."}
            </Text>
          </View>
          <View>
            <View style={styles.separador} />
            <Text style={styles.accion}>VER COLECCIÓN</Text>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

export default function HoodExploreCategories({
  categorias,
  productos,
  onSelect,
  onViewAll,
}: Props) {
  const { width: anchoPantalla } = useWindowDimensions();
  const [anchoContenedor, setAnchoContenedor] = useState(0);

  // La sección está dentro del padding horizontal de 18 del Inicio.
  // Tomamos el ancho medido y calculamos dos tarjetas completas por fila.
  const disponible = anchoContenedor || Math.max(1, anchoPantalla - 36);
  const anchoTarjeta = Math.min(
    ANCHO_MAXIMO_TARJETA,
    Math.max(1, (disponible - SEPARACION) / 2),
  );

  return (
    <View
      style={styles.seccion}
      onLayout={({ nativeEvent }) => {
        const nuevo = nativeEvent.layout.width;
        if (nuevo > 0 && Math.abs(nuevo - anchoContenedor) > 1) {
          setAnchoContenedor(nuevo);
        }
      }}
    >
      <View style={styles.encabezado}>
        <Text style={styles.titulo}>Encuentra tu estilo.</Text>
        <Text style={styles.subtitulo}>
          Empieza por lo que mejor va contigo.
        </Text>
      </View>

      <ScrollView
        horizontal
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={anchoTarjeta + SEPARACION}
        snapToAlignment="start"
        contentContainerStyle={styles.carrusel}
        accessibilityLabel="Categorías de HoodStore; desliza para explorar"
      >
        {categorias.map((categoria) => (
          <CategoriaCard
            key={categoria}
            categoria={categoria}
            producto={productos.find((item) => item.categoria === categoria)}
            ancho={anchoTarjeta}
            onPress={() => onSelect(categoria)}
          />
        ))}
      </ScrollView>

      <View style={styles.pieSeccion}>
        <Text style={styles.indicacion}>DESLIZA PARA EXPLORAR</Text>
        <Pressable
          onPress={onViewAll}
          accessibilityRole="button"
          accessibilityLabel="Ver catálogo completo"
          style={({ pressed }) => [styles.verTodo, pressed && styles.pulsado]}
        >
          <Text style={styles.verTodoTexto}>VER TODO</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  seccion: {
    marginTop: 38,
    marginBottom: 4,
  },
  encabezado: {
    marginBottom: 19,
  },
  titulo: {
    color: "#17181D",
    fontSize: 27,
    fontWeight: "900",
    letterSpacing: -0.9,
  },
  subtitulo: {
    color: "#777771",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 5,
  },
  carrusel: {
    flexDirection: "row",
    gap: SEPARACION,
    paddingVertical: 4,
  },
  tarjeta: {
    width: "100%",
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#191A20",
    // El contenedor recorta ambas partes con las mismas esquinas.
  },
  fotoContenedor: {
    width: "100%",
    // La altura se obtiene del ancho disponible en la tarjeta.
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  foto: {
    width: "100%",
    height: "100%",
    // Sin padding ni márgenes: la imagen toca directamente el pie negro.
  },
  sinFoto: {
    color: "#777771",
    fontSize: 11,
    fontWeight: "800",
  },
  pieTarjeta: {
    height: ALTO_PIE,
    marginTop: 0,
    borderTopWidth: 0,
    backgroundColor: "#191A20",
    paddingHorizontal: 12,
    paddingTop: 11,
    paddingBottom: 12,
    justifyContent: "space-between",
  },
  nombre: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
    lineHeight: 20,
    letterSpacing: -0.5,
    includeFontPadding: false,
  },
  descripcion: {
    color: "#C9CAD1",
    fontSize: 9.5,
    lineHeight: 14,
    marginTop: 3,
    includeFontPadding: false,
  },
  separador: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#444650",
    marginBottom: 9,
  },
  accion: {
    color: "#B6BFFF",
    fontSize: 9.5,
    fontWeight: "900",
    letterSpacing: 0.6,
    includeFontPadding: false,
  },
  pieSeccion: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  indicacion: {
    color: "#88888E",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.7,
  },
  verTodo: {
    paddingVertical: 8,
    paddingLeft: 10,
  },
  pulsado: {
    opacity: 0.6,
  },
  verTodoTexto: {
    color: "#5666E9",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
});
