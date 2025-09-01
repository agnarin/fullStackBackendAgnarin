// Interface base on the data model
export interface User { id:number; name:string; email:string; createdAt:string;}
export interface Order { id:number; userId:number; productId:number;  amount:number; createdAt:string;}
export interface Product { id:number; name:string; price:number;}
export interface UserRow extends User { orderCount:number; orderTotal:number;}


// in-memory database
export let users:User[] = [];
export let orders:Order[] = [];
export let products:Product[] = [];

// Pre-computed map for performance
export const userOrderAggregates = new Map<number, { orderCount: number; orderTotal: number }>();

export const setAndProcessData = (data: { users: User[]; orders: Order[]; products: Product[] }) => {
    users = data.users;
    orders = data.orders;
    products = data.products;

    console.log('Pre-computed aggregates');
    userOrderAggregates.clear();
    for (const order of orders) {
        const aggregate = userOrderAggregates.get(order.userId) || { orderCount: 0, orderTotal: 0 };
        aggregate.orderCount++;
        aggregate.orderTotal += order.amount;
        userOrderAggregates.set(order.userId, aggregate);
    }
    console.log('Pre-computed aggregates complete');
};

export const quoteCache = new Map<string, {price:number; ts: string; }>();

