/**
 * order controller
 */

// import { factories } from '@strapi/strapi';

// export default factories.createCoreController('api::order.order');



/**
 * src/api/order/controllers/order.ts
 */

import { factories } from '@strapi/strapi';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_KEY as string, {
  // @ts-ignore
  apiVersion: '2022-11-15', // Use the latest API version you prefer
});

export default factories.createCoreController('api::order.order', ({ strapi }) => ({
  async create(ctx) {
    // 1. Get User and Course ID
    const { courseId } = ctx.request.body as { courseId: string | number };
    const user = ctx.state.user;

    if (!user) {
      return ctx.unauthorized('You must be logged in to purchase');
    }

    // 2. Fetch the course
    const course = await strapi.entityService.findOne('api::course.course', courseId);

    if (!course) {
      return ctx.notFound('Course not found');
    }

    // 3. Create Stripe Checkout Session
    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        customer_email: user.email,
        mode: 'payment',
        success_url: `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.FRONTEND_URL}/cancel`,
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: course.title,
              },
              unit_amount: Math.round(course.price * 100), // Stripe expects cents
            },
            quantity: 1,
          },
        ],
      });

      // 4. Create the Order in Strapi (Status: pending)
      await strapi.entityService.create('api::order.order', {
        data: {
          user: user.id,
          course: course.id,
          checkout_session: session.id,
          order_status: 'pending',
          publishedAt: new Date(), // Important: Immediately publish the order
        },
      });

      // 5. Return the session URL to frontend
      return { stripeSessionUrl: session.url };

    } catch (err) {
      ctx.response.status = 500;
      return { error: 'Unable to create checkout session' };
    }
  },
}));