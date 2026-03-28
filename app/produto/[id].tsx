import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { produtos, useCart } from "../../context/CartContext";

export default function ProdutoDetalhe() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { cart, addToCart, removeFromCart } = useCart();

  const produto = produtos.find((p) => p.id === id);

  if (!produto) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Item não encontrado.</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const qtd = cart.find((c) => c.produto.id === id)?.quantidade || 0;

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.title}>{produto.nome}</Text>
        <Text style={styles.price}>R$ {produto.preco.toFixed(2)}</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.btn} onPress={() => removeFromCart(produto.id)} disabled={qtd === 0}>
          <Text style={[styles.btnText, qtd === 0 && styles.disabled]}>-</Text>
        </TouchableOpacity>
        <Text style={styles.qtd}>{qtd}</Text>
        <TouchableOpacity style={styles.btn} onPress={() => addToCart(produto)}>
          <Text style={styles.btnText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: "#ffffff", justifyContent: "center", alignItems: "center" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#ffffff" },
  info: { alignItems: "center", marginBottom: 64 },
  title: { fontSize: 24, color: "#000000", marginBottom: 8 },
  price: { fontSize: 18, color: "#888888" },
  actions: { flexDirection: "row", alignItems: "center" },
  btn: { paddingHorizontal: 24, paddingVertical: 12 },
  btnText: { fontSize: 28, color: "#000000", fontWeight: "200" },
  disabled: { color: "#eeeeee" },
  qtd: { fontSize: 20, minWidth: 48, textAlign: "center", color: "#000000" },
  error: { fontSize: 16, color: "#000000", marginBottom: 16 },
  back: { color: "#888888", fontSize: 14 },
});