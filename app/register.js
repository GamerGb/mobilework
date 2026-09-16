import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";

import AppInput from "../src/components/AppInput";
import AppButton from "../src/components/AppButton";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function handleRegister() {
    setLoading(true);

    // Coloque aqui a lógica de criação da conta.

    setLoading(false);
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.form}>
        <Text style={styles.title}>Criar conta</Text>

        <Text style={styles.subtitle}>
          Comece a controlar suas finanças
        </Text>

        <AppInput
          label="Nome"
          placeholder="Seu nome"
          autoCapitalize="words"
          value={name}
          onChangeText={setName}
        />

        <AppInput
          label="Email"
          placeholder="seu@email.com"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <AppInput
          label="Senha"
          placeholder="******"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <AppInput
          label="Confirmar senha"
          placeholder="******"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <AppButton
          title="Criar conta"
          loading={loading}
          onPress={handleRegister}
        />

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.link}>
            Já tenho uma conta
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f8f9fa",
  },

  form: {
    width: "100%",
  },

  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#2f3540",
    textAlign: "center",
  },

  subtitle: {
    color: "#7f8c9d",
    textAlign: "center",
    marginBottom: 32,
  },

  link: {
    color: "#008f72",
    textAlign: "center",
    marginTop: 20,
    fontWeight: "700",
  },
});