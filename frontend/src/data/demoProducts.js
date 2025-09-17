// Demo products data for immediate UI display
export const demoProducts = [
  {
    productId: 1,
    brand: "Nike",
    name: "Air Max 270",
    description: "The Nike Air Max 270 delivers visible cushioning under every step. The design draws inspiration from Air Max icons, showcasing Nike's greatest innovation with its large window and fresh array of colors.",
    price: 150.00,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Sneakers",
    sizes: ["7", "8", "9", "10", "11", "12"]
  },
  {
    productId: 2,
    brand: "Adidas",
    name: "Ultraboost 22",
    description: "Built for runners who want to go the distance, the Ultraboost 22 features responsive Boost midsole technology and a Primeknit+ upper for comfort.",
    price: 180.00,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
    category: "Running",
    sizes: ["7", "8", "9", "10", "11", "12"]
  },
  {
    productId: 3,
    brand: "Jordan",
    name: "Air Jordan 1 Retro High",
    description: "The Air Jordan 1 Retro High OG is a classic basketball shoe that combines style and performance. Features premium leather construction and iconic colorways.",
    price: 170.00,
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a0?w=400&h=400&fit=crop",
    category: "Basketball",
    sizes: ["7", "8", "9", "10", "11", "12"]
  },
  {
    productId: 4,
    brand: "Converse",
    name: "Chuck Taylor All Star",
    description: "The classic Chuck Taylor All Star sneaker features a canvas upper, rubber toe cap, and iconic star logo. A timeless design that never goes out of style.",
    price: 65.00,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    category: "Casual",
    sizes: ["7", "8", "9", "10", "11", "12"]
  },
  {
    productId: 5,
    brand: "Vans",
    name: "Old Skool",
    description: "The Vans Old Skool is a classic skateboarding shoe featuring the iconic side stripe, durable canvas and suede construction, and vulcanized rubber sole.",
    price: 75.00,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
    category: "Skateboarding",
    sizes: ["7", "8", "9", "10", "11", "12"]
  },
  {
    productId: 6,
    brand: "New Balance",
    name: "990v5",
    description: "The New Balance 990v5 combines premium materials with advanced cushioning technology. Made in the USA with meticulous attention to detail.",
    price: 185.00,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
    category: "Lifestyle",
    sizes: ["7", "8", "9", "10", "11", "12"]
  },
  {
    productId: 7,
    brand: "Puma",
    name: "RS-X Reinvention",
    description: "The Puma RS-X Reinvention features bold design elements and chunky sole construction. A modern take on retro running shoe aesthetics.",
    price: 120.00,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
    category: "Lifestyle",
    sizes: ["7", "8", "9", "10", "11", "12"]
  },
  {
    productId: 8,
    brand: "Reebok",
    name: "Classic Leather",
    description: "The Reebok Classic Leather is a timeless sneaker featuring premium leather construction and clean, minimalist design. Perfect for everyday wear.",
    price: 85.00,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    category: "Casual",
    sizes: ["7", "8", "9", "10", "11", "12"]
  }
];

export const getProductById = (id) => {
  return demoProducts.find(product => product.productId === parseInt(id));
};

export const getProductsByCategory = (category) => {
  return demoProducts.filter(product => product.category === category);
};

export const getAllCategories = () => {
  return [...new Set(demoProducts.map(product => product.category))];
};
