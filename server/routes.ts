import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { orderStorage, sendDiscordNotification } from "./orders";
import { createOrderSchema } from "@shared/cart-schema";
import multer from "multer";
import path from "path";
import fs from "fs";
import express from "express";

// Configure multer for file uploads
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  dest: uploadDir,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Order management endpoints
  app.post("/api/orders", upload.single('paymentProof'), async (req, res) => {
    try {
      const orderData = JSON.parse(req.body.order);
      
      // Validate order data
      const validatedOrder = createOrderSchema.parse(orderData);
      
      // Handle payment proof upload
      let paymentProofUrl = "";
      if (req.file) {
        const fileExtension = path.extname(req.file.originalname);
        const newFileName = `${validatedOrder.customerInfo.email}_${Date.now()}${fileExtension}`;
        const newFilePath = path.join(uploadDir, newFileName);
        
        fs.renameSync(req.file.path, newFilePath);
        paymentProofUrl = `/uploads/${newFileName}`;
      }

      // Create order
      const order = await orderStorage.createOrder({
        ...validatedOrder,
        paymentProof: paymentProofUrl
      });

      // Send Discord notification
      await sendDiscordNotification(order, paymentProofUrl ? `${req.protocol}://${req.get('host')}${paymentProofUrl}` : undefined);

      res.json({ 
        success: true, 
        orderId: order.id,
        message: "Order created successfully. You will be contacted for verification.",
        contactInfo: {
          whatsapp: "+91 9122406498",
          telegram: "@azroncheats", 
          discord: "1233107669980549253"
        }
      });
    } catch (error: any) {
      console.error('Order creation error:', error);
      res.status(400).json({ 
        success: false, 
        message: error.message || "Failed to create order" 
      });
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await orderStorage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch order" });
    }
  });

  app.patch("/api/orders/:id/verify", async (req, res) => {
    try {
      const order = await orderStorage.updateOrderStatus(
        req.params.id, 
        'verified', 
        new Date().toISOString()
      );
      res.json({ success: true, order });
    } catch (error) {
      res.status(500).json({ message: "Failed to verify order" });
    }
  });

  app.get("/api/orders", async (req, res) => {
    try {
      const orders = await orderStorage.getAllOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  // Serve uploaded files
  app.use('/uploads', (req, res, next) => {
    res.setHeader('Cache-Control', 'public, max-age=31536000');
    next();
  });
  app.use('/uploads', express.static(uploadDir));

  const httpServer = createServer(app);

  return httpServer;
}
