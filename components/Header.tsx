// Importamos React.
import React from "react";

// Importamos los elementos visuales de React Native.
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet
} from "react-native";

// Importamos la librería de iconos.
import { Ionicons } from "@expo/vector-icons";

// Importamos los colores del juego.
import { Colors } from "../styles/colors";

// Definimos los datos que recibirá el encabezado.
interface HeaderProps {

    // Puntuación actual del jugador.
    score: number;

    // Función que reinicia la partida.
    onRestart: () => void;
}

// Creamos y exportamos el componente Header.
export default function Header({
    score,
    onRestart
}: HeaderProps) {

    return (
        <View style={styles.container}>

            {/* Contenedor del título y la puntuación. */}
            <View>

                {/* Mostramos el nombre del juego. */}
                <Text style={styles.title}>
                    Snake Game
                </Text>

                {/* Mostramos la puntuación actual. */}
                <Text style={styles.score}>
                    Score: {score}
                </Text>

            </View>

            {/* Botón para reiniciar la partida. */}
            <TouchableOpacity
                style={styles.button}
                onPress={onRestart}
            >

                {/* Icono de reinicio. */}
                <Ionicons
                    name="refresh"
                    size={28}
                    color="white"
                />

            </TouchableOpacity>

        </View>
    );
}

// Definimos los estilos del encabezado.
const styles = StyleSheet.create({

    container: {

        // Colocamos los elementos horizontalmente.
        flexDirection: "row",

        // Separamos el texto del botón.
        justifyContent: "space-between",

        // Centramos verticalmente los elementos.
        alignItems: "center",

        // Agregamos espacio alrededor.
        padding: 15,
    },

    title: {

        // Tamaño del título.
        fontSize: 28,

        // Texto en negritas.
        fontWeight: "bold",

        // Color verde oscuro.
        color: Colors.primary,
    },

    score: {

        // Tamaño de la puntuación.
        fontSize: 20,

        // Color de la puntuación.
        color: Colors.primary,
    },

    button: {

        // Color de fondo del botón.
        backgroundColor: Colors.primary,

        // Espacio dentro del botón.
        padding: 12,

        // Redondeamos las esquinas.
        borderRadius: 10,
    },
});