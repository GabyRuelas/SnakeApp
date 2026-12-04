// Importamos el tipo de dato que representa una posición.
import { Coordinate } from "../types/types";

// Creamos una función que recibe la posición de la cabeza
// de la serpiente y la posición de la comida.
export function checkEatsFood(
    head: Coordinate,
    food: Coordinate
): boolean {

    // Regresamos true si ambas posiciones son iguales.
    return head.x === food.x && head.y === food.y;
}