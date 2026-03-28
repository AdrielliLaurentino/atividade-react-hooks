import { Link } from "expo-router";
import React, { useRef } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { produtos, useCart } from "../context/CartContext";

export default function Home() {
  const { cart, addToCart, removeFromCart, total, totalItens } = useCart();
  const listRef = useRef<FlatList>(null);

  const getQuantidade = (id: string) => {
    return cart.find((c) => c.produto.id === id)?.quantidade || 0;
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={produtos}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const qtd = getQuantidade(item.id);

          return (
            <View style={styles.card}>
              <Link href={`/produto/${item.id}`} asChild>
                <TouchableOpacity style={styles.info} activeOpacity={0.6}>
                  <Text style={styles.nome}>{item.nome}</Text>
                  <Text style={styles.preco}>R$ {item.preco.toFixed(2)}</Text>
                </TouchableOpacity>
              </Link>

              <View style={styles.actions}>
                <TouchableOpacity style={styles.btn} onPress={() => removeFromCart(item.id)} disabled={qtd === 0}>
                  <Text style={[styles.btnText, qtd === 0 && styles.disabled]}>-</Text>
                </TouchableOpacity>
                <Text style={styles.qtd}>{qtd}</Text>
                <TouchableOpacity style={styles.btn} onPress={() => addToCart(item)}>
                  <Text style={styles.btnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      <View style={styles.footer}>
        <View style={styles.footerRow}>
          <Text style={styles.footerLabel}>Total de itens</Text>
          <Text style={styles.footerValue}>{totalItens}</Text>
        </View>
        <View style={styles.footerRow}>
          <Text style={styles.footerLabel}>Total a pagar</Text>
          <Text style={styles.footerValue}>R$ {total.toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffff" },
  list: { paddingHorizontal: 24, paddingVertical: 24 },
  card: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 20, borderBottomWidth: 1, borderColor: "#fafafa" },
  info: { flex: 1 },
  nome: { fontSize: 16, color: "#000000", marginBottom: 4 },
  preco: { fontSize: 14, color: "#888888" },
  actions: { flexDirection: "row", alignItems: "center" },
  btn: { padding: 8 },
  btnText: { fontSize: 20, color: "#000000", fontWeight: "300" },
  disabled: { color: "#eeeeee" },
  qtd: { fontSize: 16, minWidth: 32, textAlign: "center", color: "#000000" },
  footer: { padding: 32, borderTopWidth: 1, borderColor: "#eeeeee", backgroundColor: "#ffffff" },
  footerRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  footerLabel: { fontSize: 14, color: "#888888", fontWeight: "400" },
  footerValue: { fontSize: 16, fontWeight: "600", color: "#000000" },
});