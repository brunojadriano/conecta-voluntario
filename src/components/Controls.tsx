import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
    type TextInputProps,
} from "react-native";
import { colors } from "../theme/colors";
import { ui } from "./Layout";

export function Field({ label, ...props }: TextInputProps & { label: string }) {
    return (
        <View style={styles.field}>
            <Text style={ui.label}>{label}</Text>
            <TextInput
                {...props}
                accessibilityLabel={label}
                placeholderTextColor={colors.muted}
                selectionColor={colors.primary}
                style={[styles.input, props.multiline && styles.multiline]}
            />
        </View>
    );
}

export function Button({
    title,
    onPress,
    disabled = false,
    secondary = false,
    expanded,
}: {
    title: string;
    onPress: () => void;
    disabled?: boolean;
    secondary?: boolean;
    expanded?: boolean;
}) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled, expanded }}
            disabled={disabled}
            onPress={onPress}
            style={({ pressed }) => [
                styles.button,
                secondary && styles.secondary,
                disabled && styles.disabled,
                pressed && ui.pressed,
            ]}
        >
            <Text
                style={[
                    styles.buttonText,
                    (secondary || disabled) && styles.darkText,
                ]}
            >
                {title}
            </Text>
        </Pressable>
    );
}

export function ErrorMessage({ message }: { message: string }) {
    return message ? (
        <Text
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
            style={styles.error}
        >
            {message}
        </Text>
    ) : null;
}

export function vacancies(count: number) {
    return count === 1
        ? "1 voluntário necessário"
        : `${count} voluntários necessários`;
}

const styles = StyleSheet.create({
    field: { gap: 7 },
    input: {
        minHeight: 48,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 7,
        paddingHorizontal: 14,
        paddingVertical: 11,
        backgroundColor: colors.white,
        fontSize: 16,
        color: colors.text,
    },
    multiline: { minHeight: 104, textAlignVertical: "top" },
    button: {
        minHeight: 48,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 7,
        backgroundColor: colors.primary,
        justifyContent: "center",
        alignItems: "center",
    },
    secondary: { backgroundColor: colors.tint },
    disabled: { backgroundColor: colors.border },
    buttonText: {
        color: colors.white,
        fontWeight: "700",
        fontSize: 16,
        textAlign: "center",
    },
    darkText: { color: colors.secondary },
    error: { color: colors.error, fontSize: 14, lineHeight: 21 },
});
