// Importamos Stack para controlar las pantallas.
import { Stack } from "expo-router";

// Importamos el componente que habilita los gestos.
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Importamos el componente que protege los espacios
// ocupados por las barras del celular.
import { SafeAreaView } from "react-native-safe-area-context";

// Importamos los colores de nuestro juego.
import { Colors } from "../../styles/colors";

// Creamos la configuración general de la aplicación.
export default function RootLayout() {

    return (

        // Habilitamos los gestos en toda la aplicación.
        <GestureHandlerRootView style={{ flex: 1 }}>

            {/* Evitamos que el juego quede debajo de las barras. */}
            <SafeAreaView
                style={{
                    flex: 1,
                    backgroundColor: Colors.background
                }}
            >

                {/* Configuramos la navegación. */}
                <Stack
                    screenOptions={{
                        headerShown: false
                    }}
                />

            </SafeAreaView>

        </GestureHandlerRootView>
    );
}