import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from "react-native";

export default function Login({ navigation }) {

  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");

  async function fazerLogin() {

    if (!usuario || !senha) {
      Alert.alert("Atenção", "Preencha usuário e senha.");
      return;
    }

    try {

      const url = "http://localhost/MOBILEAMS/login_geo/login.php";

      const resposta = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          usuario: usuario,
          senha: senha
        })
      });

      const dados = await resposta.json();

      if (dados.status === "ok") {

        if (dados.tipo === "USUARIOCOMUM") {
          navigation.navigate("HomeUsuComum");
        } else if (dados.tipo === "USUARIORESTRITO") {
          navigation.navigate("HomeUsuRestrito");
        } else {
          Alert.alert("Erro", "Tipo de usuário desconhecido.");
        }

      } else {
        Alert.alert("Erro", "Usuário ou senha inválidos.");
      }

    } catch (erro) {
      Alert.alert("Erro", "Não foi possível conectar ao servidor.");
      console.log("Erro login:", erro);
    }
  }

  return (
    <View style={styles.containerSadao}>

      <Text style={styles.tituloSadao}>Login</Text>

      <TextInput
        style={styles.inputSadao}
        placeholder="Usuário"
        value={usuario}
        onChangeText={setUsuario}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.inputSadao}
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.botaoSadao}
        onPress={fazerLogin}
      >
        <Text style={styles.textoBotaoSadao}>Entrar</Text>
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
    padding: 20
  },

  tituloSadao: {
    fontSize: 32,
    color: "#f0c040",
    fontWeight: "bold",
    marginBottom: 30
  },

  inputSadao: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16
  },

  botaoSadao: {
    backgroundColor: "#f0c040",
    padding: 14,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
    marginTop: 5
  },

  textoBotaoSadao: {
    color: "#0d1b2a",
    fontSize: 16,
    fontWeight: "bold"
  }
});