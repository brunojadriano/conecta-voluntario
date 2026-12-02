import { useState } from "react";
import { Link, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { Button, ErrorMessage, Field } from "../components/Controls";
import { FormPage, Header, ui } from "../components/Layout";
import { colors } from "../theme/colors";
import useSession from "../contexts/session/useSession";

export default function LoginScreen() {
    const { login } = useSession();
    const { registered } = useLocalSearchParams<{ registered?: string }>();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const wide = useWindowDimensions().width >= 760;

    function submit() {
        if (!email.trim() || !password)
            return setError("Preencha o e-mail e a senha.");
        if (!login(email, password))
            setError(
                "E-mail ou senha incorretos. Confira os dados e tente novamente.",
            );
    }

    return (
        <FormPage>
            <Header login />
            <View style={[ui.content, styles.content, wide && styles.columns]}>
                <View style={[ui.card, styles.form, wide && styles.wideForm]}>
                    <Text accessibilityRole="header" style={ui.heading}>
                        Acesse sua conta
                    </Text>
                    {registered === "1" && (
                        <Text accessibilityLiveRegion="polite" style={ui.body}>
                            Conta criada. Entre com seu e-mail e senha.
                        </Text>
                    )}
                    <Field
                        label="E-mail"
                        placeholder="seu@email.com"
                        autoCapitalize="none"
                        autoCorrect={false}
                        keyboardType="email-address"
                        autoComplete="email"
                        value={email}
                        onChangeText={setEmail}
                    />
                    <Field
                        label="Senha"
                        placeholder="Digite sua senha"
                        secureTextEntry
                        autoComplete="current-password"
                        value={password}
                        onChangeText={setPassword}
                        onSubmitEditing={submit}
                    />
                    <ErrorMessage message={error} />
                    <Button title="Entrar" onPress={submit} />
                    <View style={styles.registerRow}>
                        <Text style={ui.muted}>Ainda não tem conta?</Text>
                        <Link href="/register" style={styles.link}>
                            Criar conta
                        </Link>
                    </View>
                </View>
                <View style={[ui.card, styles.demo, wide && styles.wideDemo]}>
                    <Text accessibilityRole="header" style={ui.title}>
                        Contas de demonstração
                    </Text>
                    <View style={styles.account}>
                        <Text style={ui.label}>Organização</Text>
                        <Text selectable style={ui.muted}>
                            organizacao@exemplo.com
                        </Text>
                    </View>
                    <View style={styles.account}>
                        <Text style={ui.label}>Voluntário</Text>
                        <Text selectable style={ui.muted}>
                            voluntario@exemplo.com
                        </Text>
                    </View>
                    <View style={ui.divider} />
                    <Text style={ui.muted}>
                        Senha das duas contas:{" "}
                        <Text selectable style={ui.label}>
                            123456
                        </Text>
                    </Text>
                </View>
            </View>
        </FormPage>
    );
}

const styles = StyleSheet.create({
    content: { maxWidth: 960 },
    columns: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 24,
        paddingTop: 36,
    },
    form: { gap: 18 },
    wideForm: { flex: 1.3, padding: 28 },
    demo: { gap: 16 },
    wideDemo: { flex: 1, padding: 26 },
    registerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        columnGap: 5,
    },
    link: {
        color: colors.primary,
        fontSize: 15,
        fontWeight: "700",
        paddingVertical: 12,
    },
    account: { gap: 3 },
});
