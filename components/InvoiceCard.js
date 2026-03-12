import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import colors from "../theme/colors.js"
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
const screenWidth = Dimensions.get("window").width;
const CARD_WIDTH = (screenWidth - 60) / 2; 

export default function InvoiceCard({ item, onEdit }) {
  const [pressed, setPressed] = useState(false);
  return (
    <View style={{ width: CARD_WIDTH }}>
      <LinearGradient
        colors={colors.cardGradient}
        style={[styles.card, pressed && styles.cardPressed, pressed && { opacity: 0.6 }]}
      >
        <Text style={styles.title}>Invoice</Text>

        <Text>Qty: {item.qty}</Text>
        <Text>Price: {item.price}</Text>
        <Text>Discount: {item.discount}</Text>
        <Text>Tax: {item.tax}</Text>
        <Text style={styles.total}>Total: {item.total}</Text>

        <TouchableOpacity
          onPress={onEdit}
          activeOpacity={0.7}
          style={styles.editButton}
          onPressIn={() => setPressed(true)}
          onPressOut={() => setPressed(false)}
        >
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
   card: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardPressed: {
    elevation: 6,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },

  title: {
    color: colors.secondary,
    fontWeight: "bold"
  },

  total: {
    color: colors.primary,
    fontWeight: "bold"
  },
  edit: {
    color: colors.secondary,
    fontWeight: "600"
  },
  editButton: {
    marginTop: 10,
    alignSelf: "flex-end"
  }
});

