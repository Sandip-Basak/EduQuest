// backend/src/api/order/routes/01-custom-order.ts

export default {
  routes: [
    {
      method: 'POST',
      path: '/orders/confirm',
      handler: 'order.confirm',
    },
  ],
};