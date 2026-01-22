import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::lesson.lesson', ({ strapi }) => ({
  async find(ctx) {
    const user = ctx.state.user;

    if (!user) return ctx.unauthorized('You must be logged in');

    // 1. Get Paid Orders
    const paidOrders = await strapi.entityService.findMany('api::order.order', {
      filters: {
        user: user.id,
        status: 'paid',
      },
      populate: ['course'],
    });
    //@ts-ignore
    const ordersArray = Array.isArray(paidOrders) ? paidOrders : paidOrders.results; 
    const paidCourseIds = ordersArray.map((o: any) => o.course?.id).filter((id) => !!id);

    // --- NEW SECURITY CHECK ---
    // If user has no paid courses, STOP HERE. Don't even query the DB.
    if (paidCourseIds.length === 0) {
      return { data: [], meta: { pagination: { page: 1, pageSize: 25, pageCount: 0, total: 0 } } };
    }
    // --------------------------

    const query = ctx.query as any;
    if (!query.filters) query.filters = {};

    query.filters.section = {
      course: {
        id: {
          $in: paidCourseIds,
        },
      },
    };

    const { data, meta } = await super.find(ctx);
    return { data, meta };
  },
}));