import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import Login from "../screens/Login";
import HomeUsuComum from "../screens/HomeUsuComum";
import HomeUsuRestrito from "../screens/HomeUsuRestrito";
import MapaPontoFixo from "../screens/MapaPontoFixo";
import MapaDestinoRota from "../screens/MapaDestinoRota";
import MapaCliquePontos from "../screens/MapaCliquePontos";
import MapaPoligono from "../screens/MapaPoligono";

const Stack = createStackNavigator();

export default function StackRoutes() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">

        <Stack.Screen
          name="Login"
          component={Login}
        />

        <Stack.Screen
          name="HomeUsuComum"
          component={HomeUsuComum}
        />

        <Stack.Screen
          name="HomeUsuRestrito"
          component={HomeUsuRestrito}
        />

        <Stack.Screen
          name="MapaPontoFixo"
          component={MapaPontoFixo}
        />

        <Stack.Screen
          name="MapaDestinoRota"
          component={MapaDestinoRota}
        />

        <Stack.Screen
          name="MapaCliquePontos"
          component={MapaCliquePontos}
        />

        <Stack.Screen
          name="MapaPoligono"
          component={MapaPoligono}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}