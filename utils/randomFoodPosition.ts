// Importamos el tipo de dato de las coordenadas.
import { Coordinate } from "../types/types";

// Creamos una función que recibe el tamaño del tablero.
export function randomFoodPosition(
    width: number,
    height: number
): Coordinate {

    // Regresamos una posición aleatoria dentro del tablero.
    return {

        // Generamos una coordenada horizontal aleatoria.
        x: Math.floor(Math.random() * width),

        // Generamos una coordenada vertical aleatoria.
        y: Math.floor(Math.random() * height),

    };
}