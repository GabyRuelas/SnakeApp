// Importamos React para crear nuestro componente.
import React from "react";

// Importamos View y StyleSheet de React Native.
import { View, StyleSheet } from "react-native";

// Importamos los colores que creamos anteriormente.
import { Colors } from "../styles/colors";

// Importamos el tipo de dato de las coordenadas.
import { Coordinate } from "../types/types";

// Definimos los datos que recibirá nuestro componente.
interface SnakeProps {

    // Arreglo con todas las posiciones de la serpiente.
    snake: Coordinate[];

    // Tamaño de cada cuadrado de la serpiente.
    cellSize: number;
}

// Creamos y exportamos el componente Snake.
export default function Snake({ snake, cellSize }: SnakeProps) {

    return (
        <>
            {/* Recorremos todas las posiciones de la serpiente. */}
            {snake.map((segment, index) => (

                // Creamos un cuadrado por cada posición.
                <View
                    key={index}
                    style={[
                        styles.segment,
                        {
                            // Ancho del cuadrado.
                            width: cellSize,

                            // Alto del cuadrado.
                            height: cellSize,

                            // Posición horizontal en la pantalla.
                            left: segment.x * cellSize,

                            // Posición vertical en la pantalla.
                            top: segment.y * cellSize,

                            // La cabeza será verde oscuro
                            // y el cuerpo será verde claro.
                            backgroundColor:
                                index === 0
                                    ? Colors.primary
                                    : Colors.secondary,
                        },
                    ]}
                />
            ))}
        </>
    );
}

// Creamos los estilos del componente.
const styles = StyleSheet.create({

    segment: {

        // Permite colocar cada cuadrado en una posición exacta.
        position: "absolute",

        // Redondeamos ligeramente las esquinas.
        borderRadius: 4,
    },
});