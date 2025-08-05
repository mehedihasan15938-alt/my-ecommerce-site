
export const categories = ["Electronics", "Apparel", "Home Goods", "Books", "Beauty", "Groceries", "Sports & Outdoors", "Toys & Games", "Automotive", "Jewelry", "Health & Wellness", "Pet Supplies", "Office Products", "Furniture", "Music", "Movies & TV", "Industrial & Scientific", "Handmade", "Software", "Video Games"];
export const brands = ["SoundWave", "UrbanWear", "ComfortZone", "HarperOne", "PureLeaf", "FitLife", "Aroma Co.", "KitchenPro", "Dapper", "QuickStride", "AutoGear", "GlamourGems"];

const productTemplates = [
    { name: '{category} Gadget', description: 'A high-quality {category} gadget for your everyday needs.' },
    { name: 'Stylish {category} Accessory', description: 'Enhance your style with this {category} accessory.' },
    { name: 'Durable {brand} Product', description: 'A durable product from {brand} that you can rely on.' },
    { name: 'Premium {brand} {category}', description: 'Experience luxury with the premium {brand} {category}.' },
    { name: 'Essential {category} Item', description: 'An essential item for your {category} collection.' },
    { name: 'Affordable {brand} Solution', description: 'An affordable solution from {brand} without compromising quality.' },
];

const generateProducts = (count: number) => {
    const generatedProducts = [];
    // A pseudo-random number generator to ensure consistency between server and client
    let seed = 12345;
    const pseudoRandom = () => {
        const x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
    };

    for (let i = 1; i <= count; i++) {
        const category = categories[Math.floor(pseudoRandom() * categories.length)];
        const brand = brands[Math.floor(pseudoRandom() * brands.length)];
        const template = productTemplates[Math.floor(pseudoRandom() * productTemplates.length)];
        
        const name = template.name.replace('{category}', category).replace('{brand}', brand);
        const description = template.description.replace('{category}', category).replace('{brand}', brand);
        const price = parseFloat((pseudoRandom() * (1000 - 10) + 10).toFixed(2)) * (i % 50 + 1);
        const hasDiscount = pseudoRandom() > 0.5;

        generatedProducts.push({
            id: `prod_${i}`,
            name: name,
            price: parseFloat(price.toFixed(2)),
            discountedPrice: hasDiscount ? parseFloat((price * 0.8).toFixed(2)) : null,
            images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
            rating: parseFloat((pseudoRandom() * (5 - 3) + 3).toFixed(1)),
            stock: Math.floor(pseudoRandom() * 200),
            category: category,
            brand: brand,
            size: 'N/A',
            description: description,
            reviews: [
                { id: 1, author: 'User ' + i, rating: 5, comment: 'Great product, highly recommend!' },
            ],
        });
    }
    return generatedProducts;
};

export const products = generateProducts(500);
