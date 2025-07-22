import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useCheckout = create(
  persist(
    (set, get) => ({
      // Order details
      orderItems: [],
      orderTotal: 0,
      shippingCost: 0,
      taxAmount: 0,
      finalTotal: 0,

      // Customer information
      customerInfo: {
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
      },

      // Billing address
      billingAddress: {
        address: "",
        address2: "",
        city: "",
        state: "",
        country: "",
        zipCode: "",
      },

      // Shipping address
      shippingAddress: {
        address: "",
        address2: "",
        city: "",
        state: "",
        country: "",
        zipCode: "",
      },

      // Payment information
      paymentInfo: {
        method: "credit",
        cardHolderName: "",
        cardNumber: "",
        expiration: "",
        cvv: "",
      },

      // Checkout preferences
      preferences: {
        sameAsBilling: true,
        saveInfo: false,
        newsletter: false,
      },

      // Initialize checkout with cart items
      initializeCheckout: (cartItems, cartTotal) => {
        const shippingCost = 10.00; // Fixed shipping cost
        const taxRate = 0.08; // 8% tax rate
        const taxAmount = cartTotal * taxRate;
        const finalTotal = cartTotal + shippingCost + taxAmount;

        set({
          orderItems: cartItems,
          orderTotal: cartTotal,
          shippingCost,
          taxAmount,
          finalTotal,
        });
      },

      // Update customer information
      updateCustomerInfo: (info) => {
        set((state) => ({
          customerInfo: { ...state.customerInfo, ...info },
        }));
      },

      // Update billing address
      updateBillingAddress: (address) => {
        set((state) => ({
          billingAddress: { ...state.billingAddress, ...address },
        }));
      },

      // Update shipping address
      updateShippingAddress: (address) => {
        set((state) => ({
          shippingAddress: { ...state.shippingAddress, ...address },
        }));
      },

      // Update payment information
      updatePaymentInfo: (payment) => {
        set((state) => ({
          paymentInfo: { ...state.paymentInfo, ...payment },
        }));
      },

      // Update preferences
      updatePreferences: (preferences) => {
        set((state) => ({
          preferences: { ...state.preferences, ...preferences },
        }));
      },

      // Process order
      processOrder: async () => {
        const state = get();
        
        // Here you would typically make an API call to process the order
        const orderData = {
          items: state.orderItems,
          customerInfo: state.customerInfo,
          billingAddress: state.billingAddress,
          shippingAddress: state.preferences.sameAsBilling 
            ? state.billingAddress 
            : state.shippingAddress,
          paymentInfo: state.paymentInfo,
          totals: {
            subtotal: state.orderTotal,
            shipping: state.shippingCost,
            tax: state.taxAmount,
            total: state.finalTotal,
          },
          preferences: state.preferences,
        };

        try {
          // Simulate API call
          console.log("Processing order:", orderData);
          
          // In a real application, you would make an API call here
          // const response = await api.post('/orders', orderData);
          
          // For now, we'll just return a success response
          return {
            success: true,
            orderId: `ORD-${Date.now()}`,
            message: "Order placed successfully!",
          };
        } catch (error) {
          console.error("Error processing order:", error);
          return {
            success: false,
            message: "Failed to process order. Please try again.",
          };
        }
      },

      // Clear checkout data
      clearCheckout: () => {
        set({
          orderItems: [],
          orderTotal: 0,
          shippingCost: 0,
          taxAmount: 0,
          finalTotal: 0,
          customerInfo: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
          },
          billingAddress: {
            address: "",
            address2: "",
            city: "",
            state: "",
            country: "",
            zipCode: "",
          },
          shippingAddress: {
            address: "",
            address2: "",
            city: "",
            state: "",
            country: "",
            zipCode: "",
          },
          paymentInfo: {
            method: "credit",
            cardHolderName: "",
            cardNumber: "",
            expiration: "",
            cvv: "",
          },
          preferences: {
            sameAsBilling: true,
            saveInfo: false,
            newsletter: false,
          },
        });
      },
    }),
    {
      name: "cuffino-checkout",
      storage: typeof window !== 'undefined' 
        ? createJSONStorage(() => localStorage)
        : undefined,
    }
  )
);

export default useCheckout; 