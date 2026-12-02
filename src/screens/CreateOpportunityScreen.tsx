import { useState } from "react";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { Button, ErrorMessage, Field } from "../components/Controls";
import { FormPage, Header, ui } from "../components/Layout";
import type { Opportunity } from "../types";

type Props = {
    onPublish: (draft: Omit<Opportunity, "id" | "organizationId">) => void;
};

export function CreateOpportunityScreen({ onPublish }: Props) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [quantity, setQuantity] = useState("");
    const [contact, setContact] = useState("");
    const [error, setError] = useState("");

    function submit() {
        if (
            !title.trim() ||
            !description.trim() ||
            !quantity.trim() ||
            !contact.trim()
        )
            return setError("Preencha todos os campos antes de publicar.");
        const volunteersNeeded = Number(quantity.trim());
        if (
            !/^\d+$/.test(quantity.trim()) ||
            !Number.isSafeInteger(volunteersNeeded) ||
            volunteersNeeded < 1
        ) {
            return setError(
                "A quantidade de voluntários deve ser um número inteiro maior que zero.",
            );
        }
        onPublish({
            title: title.trim(),
            description: description.trim(),
            volunteersNeeded,
            contact: contact.trim(),
        });
        router.dismissTo("/my-opportunities");
    }

    return (
        <FormPage>
            <Header onBack={() => router.dismissTo("/my-opportunities")} />
            <View style={ui.content}>
                <Text style={ui.heading} accessibilityRole="header">
                    Nova oportunidade
                </Text>
                <View style={ui.card}>
                    <Field
                        label="Título"
                        value={title}
                        onChangeText={setTitle}
                    />
                    <Field
                        label="Descrição"
                        multiline
                        value={description}
                        onChangeText={setDescription}
                    />
                    <Field
                        label="Quantidade de voluntários necessários"
                        keyboardType="number-pad"
                        value={quantity}
                        onChangeText={setQuantity}
                    />
                    <Field
                        label="Informações de contato"
                        placeholder="E-mail ou telefone"
                        value={contact}
                        onChangeText={setContact}
                    />
                    <ErrorMessage message={error} />
                    <Button title="Publicar oportunidade" onPress={submit} />
                </View>
            </View>
        </FormPage>
    );
}
