export const skins = [
    { id: 'marble_white', name: 'Marble White', icon: '🤍', price: 14.99, category: 'Texture' },
    { id: 'marble_black', name: 'Marble Black', icon: '🖤', price: 14.99, category: 'Texture' },
    { id: 'carbon_fiber', name: 'Carbon Fiber', icon: '⚫', price: 12.99, category: 'Texture' },
    { id: 'brushed_metal', name: 'Brushed Metal', icon: '🔘', price: 15.99, category: 'Texture' },
    { id: 'wood_grain', name: 'Wood Grain', icon: '🟤', price: 13.99, category: 'Texture' },
    { id: 'leather_tan', name: 'Leather Tan', icon: '🧡', price: 16.99, category: 'Premium' },
    { id: 'galaxy_print', name: 'Galaxy Print', icon: '🌌', price: 11.99, category: 'Pattern' },
    { id: 'floral_garden', name: 'Floral Garden', icon: '🌸', price: 11.99, category: 'Pattern' },
    { id: 'geometric', name: 'Geometric', icon: '🔷', price: 10.99, category: 'Pattern' },
    { id: 'abstract_art', name: 'Abstract Art', icon: '🎨', price: 12.99, category: 'Pattern' },
    { id: 'neon_glow', name: 'Neon Glow', icon: '💜', price: 13.99, category: 'Glow' },
    { id: 'sunset_gradient', name: 'Sunset Gradient', icon: '🌅', price: 12.99, category: 'Gradient' },
    { id: 'ocean_wave', name: 'Ocean Wave', icon: '🌊', price: 11.99, category: 'Nature' },
    { id: 'camo_green', name: 'Camo Green', icon: '🟢', price: 10.99, category: 'Pattern' },
    { id: 'matte_black', name: 'Matte Black', icon: '⬛', price: 9.99, category: 'Solid' },
    { id: 'matte_white', name: 'Matte White', icon: '⬜', price: 9.99, category: 'Solid' },
];

export const getSkinById = id => skins.find(s => s.id === id);
