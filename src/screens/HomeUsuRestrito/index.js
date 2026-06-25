import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";

export default function HomeUsuRestrito({ navigation }) {

  return (
    <View style={styles.containerSadao}>

      <Text style={styles.tituloSadao}>
        Home - Usuário Restrito
      </Text>

      <TouchableOpacity
        style={styles.botaoSadao}
        onPress={() => navigation.navigate("MapaCliquePontos")}
      >
        <Text style={styles.textoBotaoSadao}>
          Mapa Clique Pontos
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoSadao}
        onPress={() => navigation.navigate("MapaPoligono")}
      >
        <Text style={styles.textoBotaoSadao}>
          Mapa Polígono
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  containerSadao: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0d1b2a",
    padding: 20,
    gap: 16
  },

  tituloSadao: {
    fontSize: 24,
    color: "#f0c040",
    fontWeight: "bold",
    marginBottom: 20
  },

  botaoSadao: {
    backgroundColor: "#1e3a5f",
    padding: 16,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#f0c040"
  },

  textoBotaoSadao: {
    color: "#f0c040",
    fontSize: 16,
    fontWeight: "bold"
  }
});