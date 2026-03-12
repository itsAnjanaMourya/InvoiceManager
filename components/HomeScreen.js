import { useState } from "react";
import { View, FlatList, StyleSheet, Text } from "react-native";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import InvoiceForm from "./InvoiceForm";
import InvoiceCard from "./InvoiceCard";
import { calculateInvoice } from "../utils/calculateInvoice";
import colors from "../theme/colors";
import GradientTitle from "./GradientTitle";


export default function HomeScreen() {
    const [errors, setErrors] = useState({});
    const [form, setForm] = useState({
        qty: "",
        price: "",
        discountPercent: "",
        discount: "",
        taxPercent: "",
        tax: "",
        total: ""
    });

    const [invoices, setInvoices] = useState([]);
    const [editingIndex, setEditingIndex] = useState(null);

    const handleChange = (key, value) => {
        const updated = { ...form, [key]: value };
        const calculated = calculateInvoice(updated);
        setForm({ ...calculated, [key]: value });
    };

    const submitInvoice = () => {
        let newErrors = {};
        if (!form.qty) newErrors.qty = "Quantity required";
        if (!form.price) newErrors.price = "Price required";
        if (!form.discountPercent) newErrors.discountPercent = "Discount % required";
        if (!form.taxPercent) newErrors.taxPercent = "Tax % required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        if (editingIndex !== null) {
            const updated = [...invoices];
            updated[editingIndex] = form;
            setInvoices(updated);
            setEditingIndex(null);
        } else {
            setInvoices([...invoices, form]);
        }

        setForm({
            qty: "",
            price: "",
            discountPercent: "",
            discount: "",
            taxPercent: "",
            tax: "",
            total: ""
        });
    };

    const editInvoice = (index) => {
        setForm(invoices[index]);
        setEditingIndex(index);
    };

    return (
        <View style={styles.container}>
            <GradientTitle text="Invoice Manager" style={styles.title} />
            <InvoiceForm
                form={form}
                errors={errors}
                onChange={handleChange}
                onSubmit={submitInvoice}
                isEditing={editingIndex !== null}
            />

            <FlatList
                data={invoices}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: "space-between" }}
                contentContainerStyle={{ paddingBottom: 10, paddingHorizontal: 20 }}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item, index }) => (
                    <InvoiceCard
                        item={item}
                        onEdit={() => editInvoice(index)}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    marginTop: 40, 
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
  },
});