import { useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Upload, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import type { PaymentMethod } from "@shared/cart-schema";

export default function Checkout() {
  const { items, getTotalAmount, clearCart } = useCartStore();
  const { toast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | "">("");
  const [customerInfo, setCustomerInfo] = useState({
    email: "",
    phone: "",
    discordId: "",
    telegramId: ""
  });
  const [paymentProof, setPaymentProof] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalAmount = getTotalAmount();

  const paymentOptions = {
    upi: { name: "UPI Payment", icon: "💳", instructions: "Pay using any UPI app (GPay, PhonePe, Paytm)" },
    paytm: { name: "Paytm", icon: "📱", instructions: "Pay using Paytm wallet or app" },
    phonepe: { name: "PhonePe", icon: "📲", instructions: "Pay using PhonePe app" },
    googlepay: { name: "Google Pay", icon: "💰", instructions: "Pay using Google Pay" },
    netbanking: { name: "Net Banking", icon: "🏦", instructions: "Pay using your bank's net banking" },
    card: { name: "Credit/Debit Card", icon: "💳", instructions: "Pay using your debit or credit card" },
    crypto_bitcoin: { name: "Bitcoin", icon: "₿", instructions: "Pay using Bitcoin cryptocurrency" },
    crypto_ethereum: { name: "Ethereum", icon: "Ξ", instructions: "Pay using Ethereum cryptocurrency" },
    crypto_usdt: { name: "USDT", icon: "₮", instructions: "Pay using Tether (USDT)" }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload an image smaller than 5MB",
          variant: "destructive"
        });
        return;
      }
      setPaymentProof(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!paymentMethod) {
        throw new Error("Please select a payment method");
      }

      if (!customerInfo.email || !customerInfo.phone) {
        throw new Error("Please fill in all required fields");
      }

      // Create order and send verification
      const formData = new FormData();
      formData.append('order', JSON.stringify({
        items,
        totalAmount: totalAmount.toString(),
        paymentMethod,
        customerInfo,
        paymentStatus: 'pending'
      }));
      
      if (paymentProof) {
        formData.append('paymentProof', paymentProof);
      }

      const response = await fetch('/api/orders', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error('Failed to create order');
      }

      const order = await response.json();

      // Clear cart and show success
      clearCart();
      
      toast({
        title: "Order Submitted Successfully!",
        description: "Your order has been submitted for verification. You will be contacted shortly.",
      });

      // Show contact information
      showContactInfo();

    } catch (error: any) {
      toast({
        title: "Order Failed",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const showContactInfo = () => {
    toast({
      title: "Contact Information",
      description: "WhatsApp: +91 9122406498 | Telegram: @azroncheats | Discord: 1233107669980549253",
    });
  };

  const openWhatsApp = () => {
    window.open(`https://wa.me/919122406498?text=Hi, I want to purchase AZRON cheats. Order total: ₹${totalAmount}`, '_blank');
  };

  const openTelegram = () => {
    window.open('https://t.me/azroncheats', '_blank');
  };

  const openDiscord = () => {
    navigator.clipboard.writeText('1233107669980549253');
    toast({
      title: "Discord ID Copied",
      description: "Discord ID copied to clipboard: 1233107669980549253"
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-darker text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-gray-400 mb-8">Add some products to proceed with checkout</p>
          <Link href="/">
            <Button className="bg-gradient-to-r from-electric-blue to-neon-blue">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Store
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-darker text-white py-8">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" className="mr-4 text-gray-400 hover:text-white">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Store
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Checkout</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="bg-dark-surface border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between items-start text-sm" data-testid={`order-item-${item.id}`}>
                      <div>
                        <p className="text-white font-medium">{item.title}</p>
                        <p className="text-gray-400">{item.platform.toUpperCase()} • Qty: {item.quantity}</p>
                      </div>
                      <p className="text-electric-blue font-bold">{item.price}</p>
                    </div>
                  ))}
                  <div className="border-t border-gray-700 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-white">Total:</span>
                      <span className="text-xl font-bold text-electric-blue" data-testid="checkout-total">
                        ₹{totalAmount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Options */}
            <Card className="bg-dark-surface border-gray-700 mt-6">
              <CardHeader>
                <CardTitle className="text-white">Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  onClick={openWhatsApp}
                  className="w-full bg-green-600 hover:bg-green-700"
                  data-testid="button-whatsapp"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  WhatsApp Support
                </Button>
                <Button 
                  onClick={openTelegram}
                  className="w-full bg-blue-500 hover:bg-blue-600"
                  data-testid="button-telegram"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Telegram: @azroncheats
                </Button>
                <Button 
                  onClick={openDiscord}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                  data-testid="button-discord-checkout"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Discord Support
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              <Card className="bg-dark-surface border-gray-700 mb-6">
                <CardHeader>
                  <CardTitle className="text-white">Customer Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email" className="text-gray-300">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={customerInfo.email}
                        onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                        className="bg-darker border-gray-600 text-white"
                        required
                        data-testid="input-email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-gray-300">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={customerInfo.phone}
                        onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                        className="bg-darker border-gray-600 text-white"
                        required
                        data-testid="input-phone"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="discord" className="text-gray-300">Discord ID (Optional)</Label>
                      <Input
                        id="discord"
                        value={customerInfo.discordId}
                        onChange={(e) => setCustomerInfo({...customerInfo, discordId: e.target.value})}
                        className="bg-darker border-gray-600 text-white"
                        placeholder="Your Discord ID"
                        data-testid="input-discord"
                      />
                    </div>
                    <div>
                      <Label htmlFor="telegram" className="text-gray-300">Telegram ID (Optional)</Label>
                      <Input
                        id="telegram"
                        value={customerInfo.telegramId}
                        onChange={(e) => setCustomerInfo({...customerInfo, telegramId: e.target.value})}
                        className="bg-darker border-gray-600 text-white"
                        placeholder="@username"
                        data-testid="input-telegram"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-dark-surface border-gray-700 mb-6">
                <CardHeader>
                  <CardTitle className="text-white">Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <Select value={paymentMethod} onValueChange={(value: PaymentMethod) => setPaymentMethod(value)}>
                    <SelectTrigger className="bg-darker border-gray-600 text-white" data-testid="select-payment-method">
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent className="bg-darker border-gray-600">
                      <div className="text-gray-300 text-sm font-medium px-2 py-1">Indian Payment Methods</div>
                      {Object.entries(paymentOptions).filter(([key]) => !key.startsWith('crypto')).map(([key, option]) => (
                        <SelectItem key={key} value={key} className="text-white hover:bg-gray-700">
                          <span className="flex items-center">
                            <span className="mr-2">{option.icon}</span>
                            {option.name}
                          </span>
                        </SelectItem>
                      ))}
                      <div className="text-gray-300 text-sm font-medium px-2 py-1 border-t border-gray-600 mt-1">Cryptocurrency</div>
                      {Object.entries(paymentOptions).filter(([key]) => key.startsWith('crypto')).map(([key, option]) => (
                        <SelectItem key={key} value={key} className="text-white hover:bg-gray-700">
                          <span className="flex items-center">
                            <span className="mr-2">{option.icon}</span>
                            {option.name}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  {paymentMethod && (
                    <div className="mt-4 p-4 bg-darker rounded-lg border border-gray-600">
                      <p className="text-gray-300 text-sm">
                        {paymentOptions[paymentMethod as PaymentMethod]?.instructions}
                      </p>
                      <p className="text-electric-blue font-bold mt-2">
                        Amount to pay: ₹{totalAmount.toFixed(2)}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-dark-surface border-gray-700 mb-6">
                <CardHeader>
                  <CardTitle className="text-white">Payment Verification</CardTitle>
                </CardHeader>
                <CardContent>
                  <div>
                    <Label htmlFor="payment-proof" className="text-gray-300">
                      Upload Payment Screenshot *
                    </Label>
                    <div className="mt-2">
                      <Input
                        id="payment-proof"
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="bg-darker border-gray-600 text-white file:bg-electric-blue file:text-black file:border-0 file:rounded-md file:px-4 file:py-2 file:mr-4"
                        required
                        data-testid="input-payment-proof"
                      />
                      {paymentProof && (
                        <p className="text-green-400 text-sm mt-2">
                          ✓ File uploaded: {paymentProof.name}
                        </p>
                      )}
                    </div>
                    <p className="text-gray-400 text-xs mt-1">
                      Please upload a screenshot of your payment confirmation. Max size: 5MB
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Button
                type="submit"
                disabled={isSubmitting || !paymentMethod || !paymentProof}
                className="w-full bg-gradient-to-r from-electric-blue to-neon-blue py-4 text-lg font-bold hover:shadow-lg hover:shadow-electric-blue/25 disabled:opacity-50"
                data-testid="button-submit-order"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                    Processing Order...
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-5 w-5" />
                    Submit Order for Verification
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}