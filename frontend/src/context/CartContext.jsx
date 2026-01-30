import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const localData = localStorage.getItem('cart');
        return localData ? JSON.parse(localData) : [];
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, quantity = 1) => {
        setCartItems(prev => {
            const existItem = prev.find(x => x._id === product._id);
            if (existItem) {
                return prev.map(x => x._id === product._id ? { ...x, qty: x.qty + quantity } : x);
            } else {
                return [...prev, { ...product, qty: quantity }];
            }
        });
    };

    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(x => x._id !== id));
    };

    const updateQty = (id, qty) => {
        setCartItems(prev => prev.map(x => x._id === id ? { ...x, qty: Number(qty) } : x));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQty, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};
