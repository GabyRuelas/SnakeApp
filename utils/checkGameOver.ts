// Importamos el tipo de dato de las coordenadas.
import { Coordinate } from "../types/types";

// Creamos una función que recibe la cabeza, el cuerpo
// y las dimensiones del tablero.
export function checkGameOver(
    head: Coordinate,
    snake: Coordinate[],
    width: number,
    height: number
): boolean {

    // Verificamos si la serpiente sale del tablero.
    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= width ||
        head.y >= height
    ) {
        return true;
    }

    // Recorremos las posiciones del cuerpo de la serpiente.
    for (let i = 0; i < snake.length; i++) {

        // Verificamos si la cabeza choca con su cuerpo.
        if (
            head.x === snake[i].x &&
            head.y === snake[i].y
        ) {
            return true;
        }
    }

    // Si no existe ninguna colisión, el juego continúa.
    return false;
}