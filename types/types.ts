// Define los datos que recibimos cuando el usuario desliza el dedo.
export interface GestureEventType {
    nativeEvent: {
        translationX: number; // Movimiento horizontal del dedo.
        translationY: number; // Movimiento vertical del dedo.
    };
}

// Define una posición dentro del tablero.
export interface Coordinate {
    x: number; // Posición horizontal.
    y: number; // Posición vertical.
}

// Define las cuatro direcciones posibles de la serpiente.
export enum Direction {
    Up,    // Arriba.
    Down,  // Abajo.
    Left,  // Izquierda.
    Right, // Derecha.
}
