import { useState } from "react";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Button, ErrorMessage, Field } from "../components/Controls";
import { FormPage, Header, ui } from "../components/Layout";
import { colors } from "../theme/colors";
import useSession from "../contexts/session/useSession";
import type { Role } from "../types";

export default function RegisterScreen() {
    const { register } = useSession();
    const [role, setRole] = useState<Role>("VOLUNTEER");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    function submit() {
        if (!name.trim() || !email.trim() || !phone.trim() || !password.trim())
            return setError("Preencha todos os campos para criar sua conta.");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
            return setError("Informe um e-mail válido.");
        if (
            !/^[+\d\s().-]+$/.test(phone.trim()) ||
            !/^\d{8,15}$/.test(phone.replace(/\D/g, ""))
        )
            return setError("Informe um telefone válido, incluindo o DDD.");
        if (
            !register({
                name: name.trim(),
                email: email.trim().toLowerCase(),
                phone: phone.trim(),
                password,
                role,
            })
        ) {
            return setError("Já existe uma conta com esse e-mail.");
        }
        router.dismissTo({ pathname: "/", params: { registered: "1" } });
    }

    return (
        <FormPage>
            <Header onBack={() => router.dismissTo("/")} />
            <View style={ui.content}>
                <Text style={ui.heading} accessibilityRole="header">
                    Criar conta
                </Text>
                <View style={ui.card}>
                    <Text style={ui.label}>Tipo de conta</Text>
                    <View
                        style={styles.options}
                        accessibilityRole="radiogroup"
                        accessibilityLabel="Tipo de conta"
                    >
                        {(["VOLUNTEER", "ORGANIZATION"] as const).map(
                            (option) => (
                                <Pressable
                                    key={option}
                                    accessibilityRole="radio"
                                    accessibilityState={{
                                        checked: role === option,
                                    }}
                                    onPress={() => setRole(option)}
                                    style={[
                                        styles.option,
                                        role === option && styles.selected,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            ui.label,
                                            role === option &&
                                                styles.selectedText,
                                        ]}
                                    >
                                        {option === "VOLUNTEER"
                                            ? "Voluntário"
                                            : "Organização"}
                                    </Text>
                                </Pressable>
                            ),
                        )}
                    </View>
                    <Field
                        label={
                            role === "VOLUNTEER"
                                ? "Nome completo"
                                : "Nome da organização"
                        }
                        autoCapitalize="words"
                        value={name}
                        onChangeText={setName}
                    />
                    <Field
                        label="E-mail"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        autoComplete="email"
                        value={email}
                        onChangeText={setEmail}
                    />
                    <Field
                        label="Telefone"
                        placeholder="(47) 90000-0000"
                        keyboardType="phone-pad"
                        autoComplete="tel"
                        value={phone}
                        onChangeText={setPhone}
                    />
                    <Field
                        label="Senha"
                        secureTextEntry
                        autoComplete="new-password"
                        value={password}
                        onChangeText={setPassword}
                        onSubmitEditing={submit}
                    />
                    <ErrorMessage message={error} />
                    <Button title="Criar conta" onPress={submit} />
                </View>
            </View>
        </FormPage>
    );
}

const styles = StyleSheet.create({
    options: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
    option: {
        flexGrow: 1,
        alignItems: "center",
        minHeight: 46,
        justifyContent: "center",
        padding: 9,
        borderRadius: 7,
        borderWidth: 1,
        borderColor: colors.border,
    },
    selected: { backgroundColor: colors.tint, borderColor: colors.primary },
    selectedText: { color: colors.primary },
});
