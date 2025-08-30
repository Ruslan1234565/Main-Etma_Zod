import { create } from "zustand";
import { Episode } from "../interface/journal";

interface CartItem extends Episode {
    quantity: number;
}

interface CardStore {
    card: CartItem[];
    addItem: (item: Episode) => void;
    removeItem: (id: number) => void;
    clearItems: () => void;
    incrementQuantity: (id: number) => void;
    decrementQuantity: (id: number) => void;
}



export const useCardStore = create<CardStore>((set) => ({
  card: [],
  addItem: (item: Episode) => set((state: CardStore) => {
    const existingItem = state.card.find((cardItem: CartItem) => cardItem.id === item.id);
    if (existingItem) {
      return state;
    }
    return { card: [...state.card, { ...item, quantity: 1 }] };
  }),
  removeItem: (id: number) => set((state: CardStore) => ({ card: state.card.filter((item: CartItem) => item.id !== id) })),
  clearItems: () => set({ card: [] }),
  incrementQuantity: (id: number) => set((state: CardStore) => ({
    card: state.card.map((item: CartItem) => 
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    )
  })),
  decrementQuantity: (id: number) => set((state: CardStore) => ({
    card: state.card.map((item: CartItem) => 
      item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
    ).filter((item: CartItem) => !(item.id === id && item.quantity <= 1))
  })),
}));

