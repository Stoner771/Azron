import type { Order } from "@shared/cart-schema";

interface IOrderStorage {
  createOrder(order: Omit<Order, 'id' | 'createdAt'>): Promise<Order>;
  getOrder(id: string): Promise<Order | null>;
  updateOrderStatus(id: string, status: Order['paymentStatus'], verifiedAt?: string): Promise<Order>;
  getAllOrders(): Promise<Order[]>;
}

class MemOrderStorage implements IOrderStorage {
  private orders: Map<string, Order> = new Map();

  async createOrder(orderData: Omit<Order, 'id' | 'createdAt'>): Promise<Order> {
    const id = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const order: Order = {
      ...orderData,
      id,
      createdAt: new Date().toISOString()
    };
    
    this.orders.set(id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | null> {
    return this.orders.get(id) || null;
  }

  async updateOrderStatus(id: string, status: Order['paymentStatus'], verifiedAt?: string): Promise<Order> {
    const order = this.orders.get(id);
    if (!order) {
      throw new Error('Order not found');
    }

    const updatedOrder: Order = {
      ...order,
      paymentStatus: status,
      ...(verifiedAt && { verifiedAt })
    };

    this.orders.set(id, updatedOrder);
    return updatedOrder;
  }

  async getAllOrders(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }
}

export const orderStorage = new MemOrderStorage();

// Discord webhook function
export async function sendDiscordNotification(order: Order, imageUrl?: string) {
  const webhookUrl = 'https://discord.com/api/webhooks/1405602580985286802/VUdBuabq7B1ulxOkK_36PYwycVl_Pw4mfGHR_0aZTBx5uP9GU2FP5pC0UGZ4aGZmhE7a';
  
  const embed = {
    title: "🎮 New AZRON Order Received",
    color: 0x00D4FF, // Electric blue
    fields: [
      {
        name: "📋 Order ID",
        value: order.id,
        inline: true
      },
      {
        name: "💰 Total Amount",
        value: order.totalAmount,
        inline: true
      },
      {
        name: "💳 Payment Method",
        value: order.paymentMethod.replace('_', ' ').toUpperCase(),
        inline: true
      },
      {
        name: "📧 Customer Email",
        value: order.customerInfo.email,
        inline: true
      },
      {
        name: "📱 Phone Number",
        value: order.customerInfo.phone,
        inline: true
      },
      {
        name: "🎯 Status",
        value: order.paymentStatus.toUpperCase(),
        inline: true
      },
      {
        name: "🛒 Items Ordered",
        value: order.items.map(item => `• ${item.title} (${item.platform.toUpperCase()}) x${item.quantity}`).join('\n'),
        inline: false
      }
    ],
    footer: {
      text: "AZRON Cheats - Order Management",
      icon_url: "https://cdn.discordapp.com/emojis/1180000000000000000.png"
    },
    timestamp: order.createdAt
  };

  if (order.customerInfo.discordId) {
    embed.fields.push({
      name: "🎮 Discord ID",
      value: order.customerInfo.discordId,
      inline: true
    });
  }

  if (order.customerInfo.telegramId) {
    embed.fields.push({
      name: "📱 Telegram ID", 
      value: order.customerInfo.telegramId,
      inline: true
    });
  }

  const payload = {
    content: `🚨 **New Order Alert** 🚨\n<@&ADMIN_ROLE_ID> - Order requiring verification`,
    embeds: [embed]
  };

  if (imageUrl) {
    embed.fields.push({
      name: "📷 Payment Proof",
      value: `[View Screenshot](${imageUrl})`,
      inline: false
    });
    // payload.attachments = [{ url: imageUrl }];
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      console.error('Discord webhook failed:', response.status, response.statusText);
    }
  } catch (error) {
    console.error('Failed to send Discord notification:', error);
  }
}