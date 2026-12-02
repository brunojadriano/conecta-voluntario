import type { ReactNode } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme/colors";

export function Page({ children }: { children: ReactNode }) {
    return (
        <SafeAreaView edges={["top", "right", "left"]} style={styles.safeTop}>
            <SafeAreaView edges={["bottom"]} style={styles.page}>
                {children}
            </SafeAreaView>
        </SafeAreaView>
    );
}

export function FormPage({ children }: { children: ReactNode }) {
    return (
        <Page>
            <KeyboardAvoidingView
                style={styles.page}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <ScrollView
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={styles.scroll}
                >
                    {children}
                </ScrollView>
            </KeyboardAvoidingView>
        </Page>
    );
}

function BrandMark() {
    return (
        <View style={styles.mark} accessible={false}>
            <View style={[styles.loop, styles.firstLoop]} />
            <View style={[styles.loop, styles.secondLoop]} />
        </View>
    );
}

export function Header({
    login,
    onBack,
    onLogout,
}: {
    login?: boolean;
    onBack?: () => void;
    onLogout?: () => void;
}) {
    return (
        <View style={styles.header}>
            <View style={[styles.headerInner, login && styles.loginHeader]}>
                <View style={styles.bar}>
                    <View style={styles.brand}>
                        <BrandMark />
                        <Text
                            style={[styles.brandText, login && styles.program]}
                        >
                            {login
                                ? "Extensão universitária"
                                : "Conecta Voluntário"}
                        </Text>
                    </View>
                    {(onBack || onLogout) && (
                        <Pressable
                            accessibilityRole="button"
                            onPress={onBack ?? onLogout}
                            style={({ pressed }) => [
                                styles.headerAction,
                                pressed && ui.pressed,
                            ]}
                        >
                            <Text style={styles.headerActionText}>
                                {onBack ? "Voltar" : "Sair"}
                            </Text>
                        </Pressable>
                    )}
                </View>
                {login && (
                    <View style={styles.intro}>
                        <Text
                            accessibilityRole="header"
                            style={styles.appTitle}
                        >
                            Conecta Voluntário
                        </Text>
                        <Text style={styles.description}>
                            Encontre oportunidades de voluntariado ou conecte
                            sua organização a quem quer ajudar.
                        </Text>
                    </View>
                )}
            </View>
        </View>
    );
}

export const ui = StyleSheet.create({
    content: {
        width: "100%",
        maxWidth: 748,
        alignSelf: "center",
        paddingHorizontal: 20,
        paddingTop: 28,
        paddingBottom: 28,
        gap: 18,
    },
    card: {
        backgroundColor: colors.white,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: 12,
        padding: 20,
        gap: 16,
    },
    heading: {
        fontSize: 28,
        fontWeight: "700",
        letterSpacing: -0.8,
        color: colors.secondary,
    },
    title: {
        fontSize: 20,
        lineHeight: 26,
        fontWeight: "700",
        letterSpacing: -0.3,
        color: colors.secondary,
    },
    body: { fontSize: 16, lineHeight: 24, color: colors.text },
    muted: { fontSize: 15, lineHeight: 22, color: colors.muted },
    label: { fontSize: 15, fontWeight: "600", color: colors.text },
    greeting: { gap: 5 },
    divider: { height: 1, backgroundColor: colors.border },
    pressed: { opacity: 0.76 },
});

const styles = StyleSheet.create({
    safeTop: { flex: 1, backgroundColor: colors.primary },
    page: { flex: 1, backgroundColor: colors.background },
    scroll: { flexGrow: 1 },
    header: { backgroundColor: colors.primary },
    headerInner: {
        width: "100%",
        maxWidth: 748,
        alignSelf: "center",
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    loginHeader: { maxWidth: 960, paddingTop: 26, paddingBottom: 30, gap: 18 },
    bar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    brand: { flex: 1, flexDirection: "row", alignItems: "center", gap: 10 },
    brandText: {
        flexShrink: 1,
        fontSize: 20,
        fontWeight: "700",
        letterSpacing: -0.5,
        color: colors.white,
    },
    program: { fontSize: 14, letterSpacing: 0.3, fontWeight: "600" },
    mark: { width: 33, height: 34, transform: [{ rotate: "38deg" }] },
    loop: {
        position: "absolute",
        width: 17,
        height: 24,
        borderWidth: 3,
        borderRadius: 9,
        borderColor: colors.white,
    },
    firstLoop: { left: 8, top: -1 },
    secondLoop: { left: 8, bottom: -1 },
    headerAction: {
        minHeight: 44,
        minWidth: 54,
        alignItems: "center",
        justifyContent: "center",
    },
    headerActionText: { color: colors.white, fontWeight: "600", fontSize: 15 },
    intro: { gap: 8 },
    appTitle: {
        color: colors.white,
        fontSize: 38,
        fontWeight: "700",
        letterSpacing: -1.4,
    },
    description: {
        maxWidth: 540,
        color: colors.onBlue,
        fontSize: 16,
        lineHeight: 24,
    },
});
