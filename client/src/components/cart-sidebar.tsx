import { useCartStore } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";
import { X, Plus, Minus, ShoppingCart } from "lucide-react";
import { Link } from "wouter";

export default function CartSidebar() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, getTotalAmount, getTotalItems } = useCartStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50" onClick={toggleCart} data-testid="cart-overlay">
      <div 
        className="fixed right-0 top-0 h-full w-96 bg-darker border-l border-gray-800 shadow-xl"
        onClick={(e) => e.stopPropagation()}
        data-testid="cart-sidebar"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-xl font-bold text-white flex items-center">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Cart ({getTotalItems()})
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleCart}
            className="text-gray-400 hover:text-white"
            data-testid="button-close-cart"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center text-gray-400 mt-8" data-testid="cart-empty">
              <ShoppingCart className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>Your cart is empty</p>
              <p className="text-sm mt-2">Add some cheats to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-dark-surface rounded-lg p-4 border border-gray-700" data-testid={`cart-item-${item.id}`}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-white text-sm">{item.title}</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                      className="text-red-400 hover:text-red-300 p-1"
                      data-testid={`button-remove-${item.id}`}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="text-xs text-gray-400 mb-3">
                    <span className="bg-gray-700 px-2 py-1 rounded">{item.platform.toUpperCase()}</span>
                    <span className="ml-2">{item.duration}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="h-8 w-8 p-0 text-gray-400 hover:text-white"
                        data-testid={`button-decrease-${item.id}`}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="text-white font-medium w-8 text-center" data-testid={`quantity-${item.id}`}>
                        {item.quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="h-8 w-8 p-0 text-gray-400 hover:text-white"
                        data-testid={`button-increase-${item.id}`}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="font-bold text-electric-blue" data-testid={`price-${item.id}`}>
                      {item.price}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-800 p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-bold text-white">Total:</span>
              <span className="text-xl font-bold text-electric-blue" data-testid="cart-total">
                ₹{getTotalAmount().toFixed(2)}
              </span>
            </div>
            <Link href="/checkout">
              <Button 
                className="w-full bg-gradient-to-r from-electric-blue to-neon-blue py-3 font-bold hover:shadow-lg hover:shadow-electric-blue/25"
                onClick={toggleCart}
                data-testid="button-checkout"
              >
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}