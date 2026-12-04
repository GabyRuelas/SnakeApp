// Importamos React y los hooks que necesitamos.
import { useEffect, useRef, useState } from "react";

// Importamos los elementos visuales de React Native.
import {
    StyleSheet,
    Text,
    useWindowDimensions,
    View
} from "react-native";

// Importamos el detector de gestos.
import {
    PanGestureHandler
} from "react-native-gesture-handler";

// Importamos nuestros componentes.
import Food from "./Food";
import Header from "./Header";
import Snake from "./Snake";

// Importamos los colores.
import { Colors } from "../styles/colors";

// Importamos los tipos de datos.
import {
    Coordinate,
    Direction,
    GestureEventType
} from "../types/types";

// Importamos nuestras funciones auxiliares.
import { checkEatsFood } from "../utils/checkEatsFood";
import { checkGameOver } from "../utils/checkGameOver";
import { randomFoodPosition } from "../utils/randomFoodPosition";

// Cantidad de columnas del tablero.
const BOARD_WIDTH = 15;

// Cantidad de filas del tablero.
const BOARD_HEIGHT = 20;

// Tiempo entre cada movimiento en milisegundos.
const GAME_SPEED = 200;

// Posiciones iniciales de la serpiente.
const INITIAL_SNAKE: Coordinate[] = [
    { x: 5, y: 5 },
    { x: 4, y: 5 },
    { x: 3, y: 5 }
];

// Posición inicial de la comida.
const INITIAL_FOOD: Coordinate = {
    x: 10,
    y: 10
};

// Creamos el componente principal.
export default function Game() {

    // Obtenemos el ancho y alto de la pantalla.
    const { width, height } = useWindowDimensions();

    // Calculamos el tamaño de cada casilla.
    const cellSize = Math.max(
        1,
        Math.floor(
            Math.min(
                (width - 40) / BOARD_WIDTH,
                (height - 200) / BOARD_HEIGHT
            )
        )
    );

    // Estado que guarda las posiciones de la serpiente.
    const [snake, setSnake] =
        useState<Coordinate[]>(INITIAL_SNAKE);

    // Estado que guarda la posición de la comida.
    const [food, setFood] =
        useState<Coordinate>(INITIAL_FOOD);

    // Estado que guarda la dirección actual.
    const [direction, setDirection] =
        useState<Direction>(Direction.Right);

    // Estado que guarda la puntuación.
    const [score, setScore] = useState(0);

    // Estado que indica si terminó la partida.
    const [gameOver, setGameOver] = useState(false);

    // Estado que indica si el jugador llenó el tablero.
    const [won, setWon] = useState(false);

    // Guardamos la dirección del último movimiento.
    const lastDirection = useRef(Direction.Right);

    // Guardamos la dirección solicitada por el jugador.
    const nextDirection = useRef(Direction.Right);

    // Función para reiniciar la partida.
    function restartGame() {

        // Regresamos la serpiente a su posición inicial.
        setSnake(INITIAL_SNAKE);

        // Regresamos la comida a su posición inicial.
        setFood(INITIAL_FOOD);

        // Restablecemos la dirección.
        setDirection(Direction.Right);
        lastDirection.current = Direction.Right;
        nextDirection.current = Direction.Right;

        // Regresamos la puntuación a cero.
        setScore(0);

        // Restablecemos el estado de victoria.
        setWon(false);

        // Permitimos que el juego continúe.
        setGameOver(false);
    }

    // Función para detectar los movimientos del dedo.
    function handleGesture(event: GestureEventType) {

        // Si terminó la partida, ignoramos los gestos.
        if (gameOver) {
            return;
        }

        // Obtenemos el desplazamiento horizontal y vertical.
        const { translationX, translationY } =
            event.nativeEvent;

        // Ignoramos movimientos demasiado pequeños.
        if (
            Math.abs(translationX) < 10 &&
            Math.abs(translationY) < 10
        ) {
            return;
        }

        // Guardamos la dirección solicitada.
        let newDirection = nextDirection.current;

        // Verificamos si el movimiento es horizontal.
        if (
            Math.abs(translationX) >
            Math.abs(translationY)
        ) {

            // Si el valor es positivo, vamos a la derecha.
            if (translationX > 0) {
                newDirection = Direction.Right;
            }

            // Si es negativo, vamos a la izquierda.
            else {
                newDirection = Direction.Left;
            }
        }

        // Si no es horizontal, es vertical.
        else {

            // Si el valor es positivo, vamos hacia abajo.
            if (translationY > 0) {
                newDirection = Direction.Down;
            }

            // Si es negativo, vamos hacia arriba.
            else {
                newDirection = Direction.Up;
            }
        }

        // Evitamos que la serpiente gire directamente
        // hacia la dirección contraria a su movimiento.
        if (
            (newDirection === Direction.Left &&
                lastDirection.current === Direction.Right) ||

            (newDirection === Direction.Right &&
                lastDirection.current === Direction.Left) ||

            (newDirection === Direction.Up &&
                lastDirection.current === Direction.Down) ||

            (newDirection === Direction.Down &&
                lastDirection.current === Direction.Up)
        ) {
            return;
        }

        // Guardamos la nueva dirección solicitada.
        nextDirection.current = newDirection;
    }

    // Ejecutamos automáticamente los movimientos.
    useEffect(() => {

        // Si terminó la partida, detenemos el movimiento.
        if (gameOver) {
            return;
        }

        // Creamos un temporizador para mover la serpiente.
        const timer = setTimeout(() => {

            // Obtenemos la dirección del siguiente movimiento.
            const movement = nextDirection.current;

            // Copiamos las coordenadas de la cabeza.
            const head = { ...snake[0] };

            // Modificamos la posición según la dirección.
            switch (movement) {

                case Direction.Up:
                    head.y -= 1;
                    break;

                case Direction.Down:
                    head.y += 1;
                    break;

                case Direction.Left:
                    head.x -= 1;
                    break;

                case Direction.Right:
                    head.x += 1;
                    break;
            }

            // Verificamos si la nueva cabeza alcanza la comida.
            const eatsFood = checkEatsFood(head, food);

            // Si come, conservamos todo el cuerpo.
            // Si no come, ignoramos la cola que se moverá.
            const body = eatsFood
                ? snake
                : snake.slice(0, -1);

            // Verificamos si existe una colisión.
            if (
                checkGameOver(
                    head,
                    body,
                    BOARD_WIDTH,
                    BOARD_HEIGHT
                )
            ) {

                // Terminamos la partida.
                setGameOver(true);
                return;
            }

            // Agregamos la nueva cabeza al cuerpo.
            const newSnake = [head, ...snake];

            // Si la serpiente comió una fruta.
            if (eatsFood) {

                // Aumentamos la puntuación en 10 puntos.
                setScore(previous => previous + 10);

                // Verificamos si llenó todo el tablero.
                if (
                    newSnake.length ===
                    BOARD_WIDTH * BOARD_HEIGHT
                ) {
                    setSnake(newSnake);
                    setWon(true);
                    setGameOver(true);
                    return;
                }

                // Generamos una nueva posición para la comida.
                let newFood = randomFoodPosition(
                    BOARD_WIDTH,
                    BOARD_HEIGHT
                );

                // Evitamos que aparezca encima de la serpiente.
                while (
                    newSnake.some(segment =>
                        segment.x === newFood.x &&
                        segment.y === newFood.y
                    )
                ) {

                    newFood = randomFoodPosition(
                        BOARD_WIDTH,
                        BOARD_HEIGHT
                    );
                }

                // Actualizamos la posición de la comida.
                setFood(newFood);
            }

            // Si no comió, eliminamos la última parte.
            else {
                newSnake.pop();
            }

            // Guardamos la dirección utilizada.
            lastDirection.current = movement;
            setDirection(movement);

            // Actualizamos la posición de la serpiente.
            setSnake(newSnake);

        }, GAME_SPEED);

        // Eliminamos el temporizador anterior.
        return () => clearTimeout(timer);

    }, [snake, direction, food, gameOver]);

    // Dibujamos la interfaz del juego.
    return (

        <View style={styles.container}>

            {/* Mostramos el encabezado y la puntuación. */}
            <Header
                score={score}
                onRestart={restartGame}
            />

            {/* Detectamos los gestos del jugador. */}
            <PanGestureHandler
                onGestureEvent={handleGesture}
            >

                {/* Creamos el tablero del juego. */}
                <View
                    style={[
                        styles.board,
                        {
                            width: BOARD_WIDTH * cellSize,
                            height: BOARD_HEIGHT * cellSize
                        }
                    ]}
                >

                    {/* Dibujamos la serpiente. */}
                    <Snake
                        snake={snake}
                        cellSize={cellSize}
                    />

                    {/* Dibujamos la comida si no ha ganado. */}
                    {!won && (
                        <Food
                            food={food}
                            cellSize={cellSize}
                        />
                    )}

                    {/* Mostramos un mensaje al terminar. */}
                    {gameOver && (

                        <View style={styles.overlay}>

                            <Text style={styles.gameOver}>
                                {won ? "You Win!" : "Game Over"}
                            </Text>

                            <Text style={styles.finalScore}>
                                Score: {score}
                            </Text>

                            <Text style={styles.instructions}>
                                Press restart to play again
                            </Text>

                        </View>
                    )}

                </View>

            </PanGestureHandler>

            {/* Mostramos las instrucciones del juego. */}
            <Text style={styles.help}>
                Swipe to move the snake
            </Text>

        </View>
    );
}

// Definimos los estilos de la aplicación.
const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: Colors.background,
        justifyContent: "center"
    },

    board: {
        alignSelf: "center",
        backgroundColor: "#d9f99d",
        outlineColor: Colors.primary,
        outlineWidth: 2,
        position: "relative",
        overflow: "hidden"
    },

    overlay: {

    // Permite colocar el mensaje encima del tablero.
    position: "absolute",

    // Hacemos que ocupe todo el tablero.
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,

    // Fondo negro semitransparente.
    backgroundColor: "rgba(0, 0, 0, 0.75)",

    // Centramos el mensaje de Game Over.
    justifyContent: "center",
    alignItems: "center"
},

    gameOver: {
        fontSize: 32,
        fontWeight: "bold",
        color: "white"
    },

    finalScore: {
        fontSize: 24,
        color: "white",
        marginTop: 10
    },

    instructions: {
        fontSize: 14,
        color: "white",
        marginTop: 15
    },

    help: {
        textAlign: "center",
        color: Colors.primary,
        fontSize: 16,
        marginTop: 20
    }
});