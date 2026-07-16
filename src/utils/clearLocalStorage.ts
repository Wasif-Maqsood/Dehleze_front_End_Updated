import { useAuthStore } from '../store/useAuthStore';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';

export function clearLocalStorage(): void {
  try {
    useAuthStore.getState().logout();
    useCartStore.getState().clearCart();
    useWishlistStore.getState().clearWishlist();
    localStorage.removeItem('auth-storage');
    localStorage.removeItem('cart-storage');
    localStorage.removeItem('wishlist-storage');
  } catch {
    // ignore
  }
}
