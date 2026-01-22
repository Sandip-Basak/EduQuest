/**
 * lesson controller
 */

// import { factories } from '@strapi/strapi';

// export default factories.createCoreController('api::lesson.lesson');


/**
 * src/api/lesson/controllers/lesson.ts
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::lesson.lesson', ({ strapi }) => ({
  async find(ctx) {
    const user = ctx.state.user;

    // 1. If no user is logged in, return 401
    if (!user) {
      return ctx.unauthorized('You must be logged in to access lessons');
    }

    // 2. Fetch all user's PAID orders to get allowed Course IDs
    // We use the entityService to query the database directly
    const paidOrders = await strapi.entityService.findMany('api::order.order', {
      filters: {
        user: user.id,
        order_status: 'paid', // Corrected from 'status' to 'order_status'
      },
      populate: ['course'],
    });

    // Extract the Course IDs from the orders
    // Depending on Strapi version, findMany might return { results: [] } or just []
    console.log(paidOrders);
    // @ts-ignore
    const ordersArray = Array.isArray(paidOrders) ? paidOrders : paidOrders.results;

    // We map over the orders to get the course IDs
    // Using explicit any for 'o' here to avoid complex generic typing for the Course entity
    const paidCourseIds = ordersArray.map((o: any) => o.course?.id).filter((id) => !!id);

    // 3. Inject filter: Only return lessons where section.course.id is in paidCourseIds
    // We cast ctx.query to 'any' to freely modify the filters object
    const query = ctx.query as any;

    if (!query.filters) {
      query.filters = {};
    }

    // Force the filter
    query.filters.section = {
      course: {
        id: {
          $in: paidCourseIds,
        },
      },
    };

    // 4. Execute the standard find with our forced filter
    const { data, meta } = await super.find(ctx);
    return { data, meta };
  },
}));