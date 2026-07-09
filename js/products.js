const products = [
    {
        id: 1,
        name: "Eternity Diamond Ring",
        category: "rings",
        price: 2499.00,
        image: "assets/images/ring.jpg",
        description: "A breathtaking eternity ring featuring a continuous band of flawlessly cut diamonds set in 18k rose gold. Perfect for celebrating everlasting love."
    },
    {
        id: 2,
        name: "Sapphire Tears Necklace",
        category: "necklaces",
        price: 3850.00,
        image: "assets/images/necklace.jpg",
        description: "An ultra-luxurious pendant featuring a deep blue teardrop sapphire surrounded by brilliant-cut diamonds, suspended on a platinum chain."
    },
    {
        id: 3,
        name: "Emerald Drop Earrings",
        category: "earrings",
        price: 4200.00,
        image: "assets/images/earrings.jpg",
        description: "Exquisite drop earrings showcasing vibrant green emeralds and sparkling diamonds. Designed to make a stunning impression."
    },
    {
        id: 4,
        name: "Classic Diamond Tennis Bracelet",
        category: "bracelets",
        price: 5500.00,
        image: "assets/images/bracelet.jpg",
        description: "The ultimate symbol of luxury. This tennis bracelet features perfectly matched diamonds set in 18k yellow gold, offering unmatched brilliance."
    }
];

// If in browser, attach to window
if (typeof window !== 'undefined') {
    window.jewelleryProducts = products;
}
