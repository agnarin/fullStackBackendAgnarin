import { users, userOrderAggregates, UserRow } from '../data/store';

export const getUsers = ( options: { page: number; pageSize: number, search?: string, sortBy?: string, sortDir?: 'asc' | 'desc' }) => {
   const { page = 1, pageSize = 50, search, sortBy = 'createAt', sortDir = 'desc' } = options;

   let filteredUsers = [...users];

   // 1. Filtering by name or email.
   if (search) {
        const lowercaseSearch = search.toLowerCase();
       filteredUsers = filteredUsers.filter(u => 
        u.name.toLowerCase().includes(lowercaseSearch) || 
        u.email.toLowerCase().includes(lowercaseSearch)
    );
   }

   // 2. Sorting , including by computed orderTotal    
   filteredUsers.sort((a, b) => {
       let valA: any, valB: any;
       if(sortBy === 'orderTotal') {
           valA = userOrderAggregates.get(a.id)?.orderTotal || 0;
           valB = userOrderAggregates.get(b.id)?.orderTotal || 0;
       } else {
           valA = a[sortBy as keyof typeof a];
           valB = b[sortBy as keyof typeof b];
       }

       if (valA < valB) return sortDir === 'asc' ? -1 : 1;
       if (valA > valB) return sortDir === 'asc' ? 1 : -1;
       return 0;
   });

    // 3. Pagination
   const total = filteredUsers.length;
   const startIndex = (page - 1) * pageSize;
   const paginatedUsers = filteredUsers.slice(startIndex, startIndex + pageSize);
   const items: UserRow[] = paginatedUsers.map(user => {
       return {
           ...user,
           ...(userOrderAggregates.get(user.id) || { orderCount: 0, orderTotal: 0 })
       };
   });
   
   return {items, total, page, pageSize};
};
