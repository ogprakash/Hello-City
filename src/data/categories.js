export const categories = [
    { id: 'all', name: 'All', icon: '🛍️' },
    { id: 'mobile_accessories', name: 'Mobile Accessories', icon: '📱' },
    { id: 'mobile_covers', name: 'Mobile Covers', icon: '🛡️' },
    { id: 'cables_chargers', name: 'Cables & Chargers', icon: '🔌' },
    { id: 'kitchen_ware', name: 'Kitchen Ware', icon: '🍳' },
    { id: 'home_improvement', name: 'Home Improvement', icon: '🏠' },
    { id: 'bathroom_accessories', name: 'Bathroom Accessories', icon: '🚿' },
    { id: 'electronics', name: 'Electronics', icon: '⚡' },
];

export const getCategoryById = id => categories.find(c => c.id === id);

export const getCategoryName = id => {
    const cat = getCategoryById(id);
    return cat ? cat.name : id;
};
