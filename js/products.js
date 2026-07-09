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
    },
    {
        id: 5,
        name: "Obsidian Skeleton Watch",
        category: "watches",
        price: 8900.00,
        image: "assets/images/watch.jpg",
        description: "A masterclass in horology. This mechanical skeleton watch reveals its intricate inner workings, encased in surgical-grade stainless steel with dark rhodium plating."
    },
    {
        id: 6,
        name: "Vintage Heirloom Ring",
        category: "rings",
        price: 3100.00,
        image: "assets/images/ring.jpg",
        description: "An art-deco inspired vintage ring boasting a 2-carat center diamond flanked by intricate milgrain detailing and smaller accent stones."
    },
    {
        id: 7,
        name: "Luminous Diamond Choker",
        category: "necklaces",
        price: 6200.00,
        image: "assets/images/necklace.jpg",
        description: "A striking statement piece featuring over 10 carats of VS1 diamonds, designed to rest elegantly along the collarbone."
    },
    {
        id: 8,
        name: "Emerald Halo Studs",
        category: "earrings",
        price: 2750.00,
        image: "assets/images/earrings.jpg",
        description: "Elegant stud earrings featuring rich green emeralds surrounded by a delicate halo of pave diamonds, perfect for everyday luxury."
    }
];

// If in browser, attach to window
if (typeof window !== 'undefined') {
    window.jewelleryProducts = products;
}
