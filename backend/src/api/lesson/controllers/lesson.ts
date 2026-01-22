import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::lesson.lesson', ({ strapi }) => ({
  async find(ctx) {
    const user = ctx.state.user;

    if (!user) return ctx.unauthorized('You must be logged in');

    // 1. Get Paid Orders
    const paidOrders = await strapi.entityService.findMany('api::order.order', {
      filters: {
        user: user.id,
        order_status: 'paid',
      },
      populate: ['course'], // We need the course to get its documentId
    });
    //@ts-ignore
    const ordersArray = Array.isArray(paidOrders) ? paidOrders : paidOrders.results;
    
    // FIX: Extract 'documentId' (string) instead of 'id' (number)
    const paidCourseDocumentIds = ordersArray
      .map((o: any) => o.course?.documentId)
      .filter((id) => !!id);

    // 2. Security Check: If no paid courses, return empty immediately
    if (paidCourseDocumentIds.length === 0) {
      return { data: [], meta: { pagination: { page: 1, pageSize: 25, pageCount: 0, total: 0 } } };
    }

    // 3. Inject Filter
    // We override the query to ensure we ONLY return lessons for paid courses
    // We cast to 'any' to bypass strict TS checks on the query object
    const query = ctx.query as any;
    
    if (!query.filters) query.filters = {};

    // FIX: Filter by 'documentId'
    query.filters.section = {
      course: {
        documentId: {
          $in: paidCourseDocumentIds,
        },
      },
    };

    // 4. Execute Query
    const { data, meta } = await super.find(ctx);
    return { data, meta };
  },
}));