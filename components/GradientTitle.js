import { Text, StyleSheet } from "react-native";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import colors from "../theme/colors";

export default function GradientTitle({ text, style }) {
  return (
    <MaskedView
      maskElement={
        <Text style={[styles.title, style, { backgroundColor: "transparent" }]}>
          {text}
        </Text>
      }
    >
      <LinearGradient
        colors={[colors.primary, "#4F46E5"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={[styles.title, style, { opacity: 0 }]}>{text}</Text>
      </LinearGradient>
    </MaskedView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
  },
});