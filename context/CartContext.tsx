import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

export const produtos = [
  { id: "1", nome: "Notebook", preco: 3000 },
  { id: "2", nome: "Mouse", preco: 100 },
  { id: "3", nome: "Teclado", preco: 200 },
];

export type Produto = typeof produtos[0];
export type CartItem = { produto: Produto; quantidade: number };

type CartContextType = {
  cart: CartItem[];
  addToCart: (produto: Produto) => void;
  removeFromCart: (id: string) => void;
  total: number;
  totalItens: number;
};

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = useCallback((produto: Produto) => {
    setCart((prevCart) => {
      const itemExistente = prevCart.find((item) => item.produto.id === produto.id);
      if (itemExistente) {
        return prevCart.map((item) =>
          item.produto.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
        );
      }
      return [...prevCart, { produto, quantidade: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => (item.produto.id === id ? { ...item, quantidade: item.quantidade - 1 } : item))
        .filter((item) => item.quantidade > 0)
    );
  }, []);

  const total = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.produto.preco * item.quantidade, 0);
  }, [cart]);

  const totalItens = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantidade, 0);
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, total, totalItens }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("Erro de contexto");
  return context;
};