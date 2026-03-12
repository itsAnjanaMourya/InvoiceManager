import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity } from "react-native";
import colors from "../theme/colors.js";
import { LinearGradient } from "expo-linear-gradient";

function Field({ label, keyName, value, error, onChange }) {
  return (
    <View style={styles.field}>
      <Text>{label}</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={value}
        onChangeText={(text) => onChange(keyName, text)}
      />

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}
export default function InvoiceForm({ form, errors, onChange, onSubmit, isEditing }) {
  return (
    <View style={styles.container}>

      <Field label="Qty" keyName="qty" value={form.qty} error={errors.qty} onChange={onChange} />

      <Field label="Price" keyName="price" value={form.price} error={errors.price} onChange={onChange} />

      <Field label="Discount %" keyName="discountPercent" value={form.discountPercent} error={errors.discountPercent} onChange={onChange} />

      <Field label="Discount" keyName="discount" value={form.discount} error={errors.discount} onChange={onChange} />

      <Field label="Tax %" keyName="taxPercent" value={form.taxPercent} error={errors.taxPercent} onChange={onChange} />

      <Field label="Tax" keyName="tax" value={form.tax} error={errors.tax} onChange={onChange} />

      <Field label="Total Price" keyName="total" value={form.total} error={errors.total} onChange={onChange} />

      <TouchableOpacity onPress={onSubmit} activeOpacity={0.8}>
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>{isEditing ? "Update Invoice" : "Create Invoice"}</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  field: {
    marginBottom: 10
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 8,
    marginTop: 4
  },
  error: {
    color: "red",
    fontSize: 12,
    marginTop: 3
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center"
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600"
  }
});