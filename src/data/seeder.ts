import { fa, faker } from '@faker-js/faker';
import { User, Order, Product } from './store';
import { N } from '@faker-js/faker/dist/airline-CHFQMWko';

// Function to generate seed data
export const generateData = (userCount: number, orderCount: number, productCount: number) => {
    faker.seed(123); // Ensure reproducibility

    const users: User[] = Array.from({ length: userCount }, (_, i) => ({
        id: i + 1,
        name: faker.person.fullName(),
        email: faker.internet.email(),
        createdAt: faker.date.past({ years: 3 }).toISOString(),
    }));

    const products: Product[] = Array.from({ length: productCount }, (_, i) => ({
        id: i + 1,
        name: faker.commerce.productName(),
        price: parseFloat(faker.commerce.price()),
    }));

    const orders: Order[] = Array.from({ length: orderCount }, (_, i) => ({
        id: i + 1,
        userId: faker.number.int({ min: 1, max: userCount }),
        productId: faker.number.int({ min: 1, max: productCount }),
        amount: parseFloat(faker.commerce.price({min:10, max:2000 })),
        createdAt: faker.date.recent({ days: 365 }).toISOString(),
    }));

    return { users, orders, products };
};

export interface AppNode {
    id: string;
    parentId: string | null;
    name: string;
    hasChildren: boolean;
}
export let nodes: AppNode[] = [];

export const nodeMap = new Map<string, AppNode>();
export const childrenMap = new Map<string, string[]>();
export const generateTreeData = (breadth: number, depth: number) => {
    faker.seed(456); // Ensure reproducibility
    const nodes: AppNode[] = [];
    let idCounter = 1;

    function createNode(name: string, parentId: string | null): AppNode {
        return {
            id: (++idCounter).toString(),
            parentId,
            name,
            hasChildren: false
        };
    }

    function generateChildren(parent: AppNode, currentDepth: number) {
        if (currentDepth >= depth) return;

        parent.hasChildren = true;

        for (let i = 0; i < breadth; i++) {
           const childNode = createNode(faker.system.fileName(), parent.id);
           nodes.push(childNode);
           generateChildren(childNode, currentDepth + 1);
        }
    }

    for(let i = 0; i < breadth; i++) {
        const rootNode = createNode(faker.system.directoryPath(), null);
        nodes.push(rootNode);
        generateChildren(rootNode, 1);
    }
    return nodes;
};

