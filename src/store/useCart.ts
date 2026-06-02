import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  imageUrl: string;
  sku: string;
  quantity: number;
  inventory: number;
}

export interface Coupon {
  code: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number;
}

interface CartState {
  cart: CartItem[];
  wishlist: string[]; // array of jewelry ids
  isCartOpen: boolean;
  coupon: Coupon | null;
  
  // Actions
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  
  // Wishlist Actions
  toggleWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  
  // Coupon Actions
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  
  // Calculation helper
  getCartTotal: () => number;
  getDiscountAmount: () => number;
  getFinalTotal: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      isCartOpen: false,
      coupon: null,

      addToCart: (item, quantity = 1) => {
        const { cart } = get();
        const existingItem = cart.find((i) => i.id === item.id);

        if (existingItem) {
          const newQuantity = existingItem.quantity + quantity;
          if (newQuantity <= item.inventory) {
            set({
              cart: cart.map((i) =>
                i.id === item.id ? { ...i, quantity: newQuantity } : i
              ),
              isCartOpen: true,
            });
          }
        } else {
          set({
            cart: [...cart, { ...item, quantity }],
            isCartOpen: true,
          });
        }
      },

      removeFromCart: (id) => {
        set({
          cart: get().cart.filter((item) => item.id !== id),
        });
      },

      updateQuantity: (id, quantity) => {
        const { cart } = get();
        const item = cart.find((i) => i.id === id);
        if (item && quantity > 0 && quantity <= item.inventory) {
          set({
            cart: cart.map((i) => (i.id === id ? { ...i, quantity } : i)),
          });
        }
      },

      clearCart: () => {
        set({ cart: [], coupon: null });
      },

      setCartOpen: (open) => {
        set({ isCartOpen: open });
      },

      toggleWishlist: (id) => {
        const { wishlist } = get();
        if (wishlist.includes(id)) {
          set({ wishlist: wishlist.filter((item) => item !== id) });
        } else {
          set({ wishlist: [...wishlist, id] });
        }
      },

      isInWishlist: (id) => {
        return get().wishlist.includes(id);
      },

      applyCoupon: (code) => {
        const upperCode = code.toUpperCase().trim();
        // Matching mock coupons
        if (upperCode === 'GOLDEN10') {
          set({
            coupon: {
              code: 'GOLDEN10',
              discountType: 'PERCENTAGE',
              discountValue: 10,
            },
          });
          return true;
        } else if (upperCode === 'ROYAL1000') {
          set({
            coupon: {
              code: 'ROYAL1000',
              discountType: 'FIXED',
              discountValue: 1000,
            },
          });
          return true;
        }
        return false;
      },

      removeCoupon: () => {
        set({ coupon: null });
      },

      getCartTotal: () => {
        return get().cart.reduce((total, item) => total + item.price * item.quantity, 0);
      },

      getDiscountAmount: () => {
        const { coupon, getCartTotal } = get();
        if (!coupon) return 0;
        const total = getCartTotal();
        if (coupon.discountType === 'PERCENTAGE') {
          return (total * coupon.discountValue) / 100;
        } else {
          return Math.min(coupon.discountValue, total);
        }
      },

      getFinalTotal: () => {
        return Math.max(0, get().getCartTotal() - get().getDiscountAmount());
      },
    }),
    {
      name: 'up-golden-cart-storage',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        coupon: state.coupon,
      }),
    }
  )
);
