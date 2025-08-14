import { useCartStore } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

export default function CartButton() {
  const { getTotalItems, toggleCart } = useCartStore();
  const itemCount = getTotalItems();

  return (
    <Button
      onClick={toggleCart}
      className="relative bg-gradient-to-r from-electric-blue to-neon-blue hover:shadow-lg hover:shadow-electric-blue/25"
      data-testid="button-cart"
    >
      <ShoppingCart className="h-5 w-5 mr-2" />
      Cart
      {itemCount > 0 && (
        <span 
          className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold"
          data-testid="cart-badge"
        >
          {itemCount}
        </span>
      )}
    </Button>
  );
}