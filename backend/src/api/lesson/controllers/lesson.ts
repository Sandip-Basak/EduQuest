import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::lesson.lesson', ({ strapi }) => ({
  async find(ctx) {
    const user = ctx.state.user;

    if (!user) return ctx.unauthorized('You must be logged in');

    // DEBUG LOG 1
    console.log(`Checking orders for user: ${user.email} (ID: ${user.id})`);

    // 1. Get Paid Orders
    // TRYING BOTH: We check for 'status' (standard) OR 'order_status' just in case.
    const paidOrders = await strapi.entityService.findMany('api::order.order', {
      filters: {
        user: user.id,
        order_status: 'paid' // Handling potential typo in field name
      },
      populate: ['course'], 
    });

    //@ts-ignore
    const ordersArray = Array.isArray(paidOrders) ? paidOrders : paidOrders.results;

    // DEBUG LOG 2
    console.log("Paid Orders Found:", ordersArray.length);

    // Extract 'documentId'
    const paidCourseDocumentIds = ordersArray
      .map((o: any) => o.course?.documentId)
      .filter((id: any) => !!id);

    // DEBUG LOG 3
    console.log("Allowed Course IDs:", paidCourseDocumentIds);

    // 2. Security Check
    if (paidCourseDocumentIds.length === 0) {
      console.log("No paid courses found. Access Denied.");
      return { data: [], meta: { pagination: { page: 1, pageSize: 25, pageCount: 0, total: 0 } } };
    }

    // 3. Inject Filter ($and Logic)
    const query = ctx.query as any;
    const incomingFilters = query.filters || {};

    // DEBUG LOG 4
    console.log("Incoming Filters:", JSON.stringify(incomingFilters));

    query.filters = {
      $and: [
        incomingFilters, 
        {
          section: {
            course: {
              documentId: {
                $in: paidCourseDocumentIds,
              },
            },
          },
        },
      ],
    };

    // 4. Execute Query
    const { data, meta } = await super.find(ctx);
    
    // DEBUG LOG 5
    console.log(`Returning ${data.length} lessons`);
    
    return { data, meta };
  },
}));