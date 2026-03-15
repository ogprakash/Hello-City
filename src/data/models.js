export const models = [
    // Apple
    { id: 'iphone_15_pro', name: 'iPhone 15 Pro', brandId: 'apple', icon: '📱' },
    { id: 'iphone_15', name: 'iPhone 15', brandId: 'apple', icon: '📱' },
    { id: 'iphone_14_pro', name: 'iPhone 14 Pro', brandId: 'apple', icon: '📱' },
    { id: 'iphone_14', name: 'iPhone 14', brandId: 'apple', icon: '📱' },
    { id: 'iphone_13', name: 'iPhone 13', brandId: 'apple', icon: '📱' },

    // Samsung
    { id: 'galaxy_s24_ultra', name: 'Galaxy S24 Ultra', brandId: 'samsung', icon: '📱' },
    { id: 'galaxy_s24', name: 'Galaxy S24', brandId: 'samsung', icon: '📱' },
    { id: 'galaxy_s23', name: 'Galaxy S23', brandId: 'samsung', icon: '📱' },
    { id: 'galaxy_a54', name: 'Galaxy A54', brandId: 'samsung', icon: '📱' },
    { id: 'galaxy_z_fold5', name: 'Galaxy Z Fold 5', brandId: 'samsung', icon: '📱' },

    // OnePlus
    { id: 'oneplus_12', name: 'OnePlus 12', brandId: 'oneplus', icon: '📱' },
    { id: 'oneplus_11', name: 'OnePlus 11', brandId: 'oneplus', icon: '📱' },
    { id: 'oneplus_nord_3', name: 'Nord 3', brandId: 'oneplus', icon: '📱' },
    { id: 'oneplus_nord_ce3', name: 'Nord CE 3', brandId: 'oneplus', icon: '📱' },

    // Xiaomi
    { id: 'xiaomi_14', name: 'Xiaomi 14', brandId: 'xiaomi', icon: '📱' },
    { id: 'xiaomi_13_pro', name: 'Xiaomi 13 Pro', brandId: 'xiaomi', icon: '📱' },
    { id: 'redmi_note_13', name: 'Redmi Note 13', brandId: 'xiaomi', icon: '📱' },
    { id: 'poco_f5', name: 'Poco F5', brandId: 'xiaomi', icon: '📱' },

    // Google
    { id: 'pixel_8_pro', name: 'Pixel 8 Pro', brandId: 'google', icon: '📱' },
    { id: 'pixel_8', name: 'Pixel 8', brandId: 'google', icon: '📱' },
    { id: 'pixel_7a', name: 'Pixel 7a', brandId: 'google', icon: '📱' },

    // Realme
    { id: 'realme_gt5', name: 'Realme GT 5', brandId: 'realme', icon: '📱' },
    { id: 'realme_11_pro', name: 'Realme 11 Pro+', brandId: 'realme', icon: '📱' },
    { id: 'realme_narzo_60', name: 'Narzo 60 Pro', brandId: 'realme', icon: '📱' },
];

export const getModelsByBrand = brandId =>
    models.filter(m => m.brandId === brandId);

export const getModelById = id => models.find(m => m.id === id);
