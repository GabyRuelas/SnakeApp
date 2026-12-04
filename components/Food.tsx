// Importamos React para crear nuestro componente.
import React from "react";

// Importamos los elementos visuales de React Native.
import { View, StyleSheet } from "react-native";

// Importamos los colores del juego.
import { Colors } from "../styles/colors";

// Importamos el tipo de dato de las coordenadas.
import { Coordinate } from "../types/types";

// Definimos los datos que recibirá el componente.
interface FoodProps {

    // Coordenadas de la comida.
    food: Coordinate;

    // Tamaño de cada casilla del tablero.
    cellSize: number;
}

// Creamos y exportamos el componente Food.
export default function Food({ food, cellSize }: FoodProps) {

    return (
        <View
            style={[
                styles.food,
                {
                    // Ancho de la comida.
                    width: cellSize,

                    // Alto de la comida.
                    height: cellSize,

                    // Posición horizontal.
                    left: food.x * cellSize,

                    // Posición vertical.
                    top: food.y * cellSize,

                    // Hace que la comida sea circular.
                    borderRadius: cellSize / 2,
                },
            ]}
        />
    );
}

// Definimos los estilos de la comida.
const styles = StyleSheet.create({

    food: {

        // Permite colocar la comida en una posición exacta.
        position: "absolute",

        // Utilizamos el color amarillo.
        backgroundColor: Colors.tertiary,
    },
});