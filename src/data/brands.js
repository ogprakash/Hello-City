export const brands = [
    { id: 'apple', name: 'Apple', icon: '🍎', description: 'iPhone & iPad' },
    { id: 'samsung', name: 'Samsung', icon: '📱', description: 'Galaxy Series' },
    { id: 'oneplus', name: 'OnePlus', icon: '🔴', description: 'Never Settle' },
    { id: 'xiaomi', name: 'Xiaomi', icon: '🟠', description: 'Mi & Redmi' },
    { id: 'google', name: 'Google Pixel', icon: '🔵', description: 'Pixel Series' },
    { id: 'realme', name: 'Realme', icon: '🟡', description: 'Dare to Leap' },
];

export const getBrandById = id => brands.find(b => b.id === id);
