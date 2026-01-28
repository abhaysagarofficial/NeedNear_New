// User Page JavaScript
// Mock data for demonstration - Indian vendors
const mockVendors = [
    {
        id: 1,
        category: 'vegetables',
        categoryIcon: '🥬',
        name: 'Sabzi Wala Cart',
        rating: 4.5,
        reviews: 127,
        distance: 0.3,
        description: 'Fresh farm vegetables from Punjab farms',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=400',
        location: { lat: 28.6139, lng: 77.2090 },
        products: [
            { name: 'Tamatar (Tomatoes)', price: 40, unit: 'kg', stock: 50 },
            { name: 'Pyaz (Onions)', price: 30, unit: 'kg', stock: 100 },
            { name: 'Aloo (Potatoes)', price: 25, unit: 'kg', stock: 150 },
            { name: 'Bhindi (Okra)', price: 60, unit: 'kg', stock: 30 }
        ],
        hours: '6:00 AM - 8:00 PM'
    },
    {
        id: 2,
        category: 'fruits',
        categoryIcon: '🍎',
        name: 'Phal Bhandar',
        rating: 4.8,
        reviews: 89,
        distance: 0.5,
        description: 'Fresh seasonal fruits at best prices',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400',
        location: { lat: 28.6140, lng: 77.2091 },
        products: [
            { name: 'Seb (Apples)', price: 120, unit: 'kg', stock: 30 },
            { name: 'Kela (Bananas)', price: 40, unit: 'dozen', stock: 50 },
            { name: 'Santara (Oranges)', price: 80, unit: 'kg', stock: 40 },
            { name: 'Aam (Mangoes)', price: 150, unit: 'kg', stock: 25 }
        ],
        hours: '7:00 AM - 9:00 PM'
    },
    {
        id: 3,
        category: 'grocery',
        categoryIcon: '🛒',
        name: 'Sharma Kirana Store',
        rating: 4.3,
        reviews: 203,
        distance: 0.2,
        description: 'All your daily needs under one roof',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400',
        location: { lat: 28.6138, lng: 77.2089 },
        products: [
            { name: 'Basmati Rice', price: 85, unit: 'kg', stock: 200 },
            { name: 'Toor Dal', price: 120, unit: 'kg', stock: 100 },
            { name: 'Mustard Oil', price: 180, unit: 'litre', stock: 50 },
            { name: 'Atta (Wheat Flour)', price: 45, unit: 'kg', stock: 150 }
        ],
        hours: '6:00 AM - 10:00 PM'
    },
    {
        id: 4,
        category: 'dairy',
        categoryIcon: '🥛',
        name: 'Amul Dairy Point',
        rating: 4.6,
        reviews: 156,
        distance: 0.4,
        description: 'Fresh dairy products every morning',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400',
        location: { lat: 28.6141, lng: 77.2092 },
        products: [
            { name: 'Taza Doodh (Fresh Milk)', price: 60, unit: 'litre', stock: 100 },
            { name: 'Paneer', price: 350, unit: 'kg', stock: 20 },
            { name: 'Dahi (Curd)', price: 50, unit: 'kg', stock: 50 },
            { name: 'Lassi', price: 30, unit: 'glass', stock: 40 }
        ],
        hours: '6:00 AM - 11:00 AM'
    },
    {
        id: 5,
        category: 'street-food',
        categoryIcon: '🍜',
        name: 'Chaat Wala',
        rating: 4.7,
        reviews: 342,
        distance: 0.6,
        description: 'Delicious street food made fresh',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
        location: { lat: 28.6142, lng: 77.2093 },
        products: [
            { name: 'Samosa', price: 15, unit: 'piece', stock: 100 },
            { name: 'Pakora', price: 20, unit: 'plate', stock: 50 },
            { name: 'Pani Puri', price: 30, unit: 'plate', stock: 40 },
            { name: 'Pav Bhaji', price: 60, unit: 'plate', stock: 30 }
        ],
        hours: '4:00 PM - 11:00 PM'
    },
    {
        id: 6,
        category: 'bakery',
        categoryIcon: '🥖',
        name: 'Mumbai Bakery',
        rating: 4.4,
        reviews: 98,
        distance: 0.7,
        description: 'Freshly baked goods daily',
        status: 'offline',
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
        location: { lat: 28.6137, lng: 77.2088 },
        products: [
            { name: 'Pav Bread', price: 30, unit: 'packet', stock: 50 },
            { name: 'Biscuits', price: 100, unit: 'packet', stock: 30 },
            { name: 'Cake', price: 400, unit: 'piece', stock: 10 },
            { name: 'Bun Maska', price: 25, unit: 'piece', stock: 60 }
        ],
        hours: '7:00 AM - 9:00 PM'
    },
    {
        id: 7,
        category: 'vegetables',
        categoryIcon: '🥬',
        name: 'Green Vegetable Cart',
        rating: 4.6,
        reviews: 145,
        distance: 0.8,
        description: 'Organic vegetables from local farms',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=400',
        location: { lat: 28.6143, lng: 77.2094 },
        products: [
            { name: 'Shimla Mirch (Capsicum)', price: 50, unit: 'kg', stock: 40 },
            { name: 'Palak (Spinach)', price: 30, unit: 'kg', stock: 35 },
            { name: 'Gajar (Carrots)', price: 45, unit: 'kg', stock: 60 },
            { name: 'Lauki (Bottle Gourd)', price: 35, unit: 'kg', stock: 45 }
        ],
        hours: '6:00 AM - 7:00 PM'
    },
    {
        id: 8,
        category: 'fruits',
        categoryIcon: '🍎',
        name: 'Kashmir Fruit Corner',
        rating: 4.9,
        reviews: 267,
        distance: 0.9,
        description: 'Premium quality fruits from Kashmir',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400',
        location: { lat: 28.6144, lng: 77.2095 },
        products: [
            { name: 'Kashmir Apples', price: 180, unit: 'kg', stock: 50 },
            { name: 'Papaya', price: 40, unit: 'kg', stock: 45 },
            { name: 'Mosambi', price: 60, unit: 'kg', stock: 50 },
            { name: 'Angoor (Grapes)', price: 100, unit: 'kg', stock: 30 }
        ],
        hours: '8:00 AM - 9:00 PM'
    },
    {
        id: 9,
        category: 'grocery',
        categoryIcon: '🛒',
        name: 'Patel General Store',
        rating: 4.2,
        reviews: 178,
        distance: 0.3,
        description: 'Trusted neighborhood store since 1995',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=400',
        location: { lat: 28.6136, lng: 77.2087 },
        products: [
            { name: 'Chana Dal', price: 90, unit: 'kg', stock: 80 },
            { name: 'Masoor Dal', price: 110, unit: 'kg', stock: 70 },
            { name: 'Sugar', price: 42, unit: 'kg', stock: 100 },
            { name: 'Tea Powder', price: 320, unit: 'kg', stock: 40 }
        ],
        hours: '7:00 AM - 10:00 PM'
    },
    {
        id: 10,
        category: 'street-food',
        categoryIcon: '🍜',
        name: 'Delhi Parantha Corner',
        rating: 4.8,
        reviews: 423,
        distance: 1.0,
        description: 'Authentic Delhi style paranthas',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400',
        location: { lat: 28.6145, lng: 77.2096 },
        products: [
            { name: 'Aloo Parantha', price: 40, unit: 'piece', stock: 50 },
            { name: 'Paneer Parantha', price: 60, unit: 'piece', stock: 40 },
            { name: 'Gobi Parantha', price: 50, unit: 'piece', stock: 45 },
            { name: 'Mix Parantha', price: 70, unit: 'piece', stock: 30 }
        ],
        hours: '7:00 AM - 11:00 AM, 5:00 PM - 10:00 PM'
    },
    {
        id: 11,
        category: 'dairy',
        categoryIcon: '🥛',
        name: 'Mother Dairy Booth',
        rating: 4.7,
        reviews: 289,
        distance: 0.5,
        description: 'Pure and fresh dairy products',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400',
        location: { lat: 28.6135, lng: 77.2086 },
        products: [
            { name: 'Full Cream Milk', price: 65, unit: 'litre', stock: 80 },
            { name: 'Butter', price: 55, unit: '100g', stock: 50 },
            { name: 'Ghee', price: 550, unit: 'kg', stock: 20 },
            { name: 'Buttermilk', price: 20, unit: 'packet', stock: 60 }
        ],
        hours: '6:00 AM - 10:00 PM'
    },
    {
        id: 12,
        category: 'bakery',
        categoryIcon: '🥖',
        name: 'Irani Bakery',
        rating: 4.5,
        reviews: 156,
        distance: 1.2,
        description: 'Traditional Irani baked goods',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
        location: { lat: 28.6146, lng: 77.2097 },
        products: [
            { name: 'Brun Maska', price: 30, unit: 'piece', stock: 70 },
            { name: 'Khari Biscuit', price: 80, unit: 'packet', stock: 40 },
            { name: 'Mawa Cake', price: 250, unit: 'piece', stock: 15 },
            { name: 'Nankhatai', price: 120, unit: 'packet', stock: 35 }
        ],
        hours: '6:00 AM - 9:00 PM'
    },
    {
        id: 13,
        category: 'vegetables',
        categoryIcon: '🥬',
        name: 'Farm Fresh Veggies',
        rating: 4.4,
        reviews: 198,
        distance: 1.1,
        description: 'Direct from farm to your kitchen',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=400',
        location: { lat: 28.6134, lng: 77.2085 },
        products: [
            { name: 'Baingan (Eggplant)', price: 40, unit: 'kg', stock: 55 },
            { name: 'Methi (Fenugreek)', price: 35, unit: 'kg', stock: 30 },
            { name: 'Dhaniya (Coriander)', price: 20, unit: 'bunch', stock: 80 },
            { name: 'Pudina (Mint)', price: 15, unit: 'bunch', stock: 70 }
        ],
        hours: '6:30 AM - 7:30 PM'
    },
    {
        id: 14,
        category: 'fruits',
        categoryIcon: '🍎',
        name: 'Tropical Fruits Hub',
        rating: 4.6,
        reviews: 234,
        distance: 1.3,
        description: 'Exotic and local fruits',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400',
        location: { lat: 28.6147, lng: 77.2098 },
        products: [
            { name: 'Chikoo (Sapota)', price: 70, unit: 'kg', stock: 40 },
            { name: 'Ananas (Pineapple)', price: 50, unit: 'piece', stock: 35 },
            { name: 'Nashpati (Pear)', price: 130, unit: 'kg', stock: 25 },
            { name: 'Amrud (Guava)', price: 60, unit: 'kg', stock: 45 }
        ],
        hours: '8:00 AM - 8:00 PM'
    },
    {
        id: 15,
        category: 'street-food',
        categoryIcon: '🍜',
        name: 'Momos Junction',
        rating: 4.9,
        reviews: 512,
        distance: 0.7,
        description: 'Best momos in the neighborhood',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400',
        location: { lat: 28.6133, lng: 77.2084 },
        products: [
            { name: 'Veg Momos', price: 50, unit: 'plate', stock: 60 },
            { name: 'Paneer Momos', price: 70, unit: 'plate', stock: 50 },
            { name: 'Fried Momos', price: 80, unit: 'plate', stock: 45 },
            { name: 'Tandoori Momos', price: 90, unit: 'plate', stock: 40 }
        ],
        hours: '12:00 PM - 11:00 PM'
    },
    {
        id: 16,
        category: 'grocery',
        categoryIcon: '🛒',
        name: 'Singh Brothers Store',
        rating: 4.3,
        reviews: 167,
        distance: 0.6,
        description: 'Premium groceries and spices',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400',
        location: { lat: 28.6148, lng: 77.2099 },
        products: [
            { name: 'Garam Masala', price: 200, unit: '250g', stock: 40 },
            { name: 'Haldi (Turmeric)', price: 150, unit: '500g', stock: 50 },
            { name: 'Jeera (Cumin)', price: 180, unit: '500g', stock: 45 },
            { name: 'Dhania Powder', price: 100, unit: '500g', stock: 55 }
        ],
        hours: '8:00 AM - 9:00 PM'
    },
    {
        id: 17,
        category: 'dairy',
        categoryIcon: '🥛',
        name: 'Gokul Dairy',
        rating: 4.5,
        reviews: 201,
        distance: 0.9,
        description: 'Fresh from our own dairy farm',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400',
        location: { lat: 28.6132, lng: 77.2083 },
        products: [
            { name: 'A2 Cow Milk', price: 80, unit: 'litre', stock: 50 },
            { name: 'Desi Ghee', price: 650, unit: 'kg', stock: 15 },
            { name: 'Malai (Cream)', price: 100, unit: '250g', stock: 30 },
            { name: 'Makhana (Fox Nuts)', price: 450, unit: 'kg', stock: 20 }
        ],
        hours: '6:00 AM - 9:00 AM, 5:00 PM - 8:00 PM'
    },
    {
        id: 18,
        category: 'street-food',
        categoryIcon: '🍜',
        name: 'South Indian Dosa Center',
        rating: 4.8,
        reviews: 389,
        distance: 1.4,
        description: 'Authentic South Indian breakfast',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400',
        location: { lat: 28.6149, lng: 77.2100 },
        products: [
            { name: 'Masala Dosa', price: 60, unit: 'piece', stock: 40 },
            { name: 'Idli Sambar', price: 40, unit: 'plate', stock: 50 },
            { name: 'Vada', price: 30, unit: 'piece', stock: 60 },
            { name: 'Uttapam', price: 70, unit: 'piece', stock: 35 }
        ],
        hours: '7:00 AM - 11:00 AM, 4:00 PM - 9:00 PM'
    },
    {
        id: 19,
        category: 'bakery',
        categoryIcon: '🥖',
        name: 'Brown Bread Bakery',
        rating: 4.6,
        reviews: 145,
        distance: 1.0,
        description: 'Healthy and fresh baked items',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=400',
        location: { lat: 28.6131, lng: 77.2082 },
        products: [
            { name: 'Brown Bread', price: 50, unit: 'loaf', stock: 40 },
            { name: 'Whole Wheat Bread', price: 45, unit: 'loaf', stock: 45 },
            { name: 'Rusk', price: 80, unit: 'packet', stock: 35 },
            { name: 'Fruit Cake', price: 350, unit: 'piece', stock: 12 }
        ],
        hours: '7:00 AM - 9:00 PM'
    },
    {
        id: 20,
        category: 'vegetables',
        categoryIcon: '🥬',
        name: 'Organic Sabzi Mandi',
        rating: 4.7,
        reviews: 276,
        distance: 1.5,
        description: 'Certified organic vegetables',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400',
        location: { lat: 28.6150, lng: 77.2101 },
        products: [
            { name: 'Organic Tomatoes', price: 55, unit: 'kg', stock: 40 },
            { name: 'Organic Cucumber', price: 45, unit: 'kg', stock: 35 },
            { name: 'Organic Beans', price: 70, unit: 'kg', stock: 30 },
            { name: 'Organic Broccoli', price: 90, unit: 'kg', stock: 25 }
        ],
        hours: '7:00 AM - 8:00 PM'
    },
    {
        id: 21,
        category: 'fruits',
        categoryIcon: '🍎',
        name: 'Seasonal Fruits Cart',
        rating: 4.4,
        reviews: 189,
        distance: 0.8,
        description: 'Best seasonal fruits available',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400',
        location: { lat: 28.6130, lng: 77.2081 },
        products: [
            { name: 'Watermelon', price: 25, unit: 'kg', stock: 80 },
            { name: 'Litchi', price: 120, unit: 'kg', stock: 30 },
            { name: 'Strawberry', price: 200, unit: 'kg', stock: 20 },
            { name: 'Pomegranate', price: 140, unit: 'kg', stock: 35 }
        ],
        hours: '8:00 AM - 8:00 PM'
    },
    {
        id: 22,
        category: 'grocery',
        categoryIcon: '🛒',
        name: 'Gupta Provision Store',
        rating: 4.1,
        reviews: 134,
        distance: 0.4,
        description: 'One-stop shop for all provisions',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=400',
        location: { lat: 28.6151, lng: 77.2102 },
        products: [
            { name: 'Sooji (Semolina)', price: 45, unit: 'kg', stock: 60 },
            { name: 'Besan (Gram Flour)', price: 70, unit: 'kg', stock: 55 },
            { name: 'Maida (All-purpose)', price: 40, unit: 'kg', stock: 70 },
            { name: 'Poha (Flattened Rice)', price: 60, unit: 'kg', stock: 50 }
        ],
        hours: '7:00 AM - 10:00 PM'
    },
    {
        id: 23,
        category: 'street-food',
        categoryIcon: '🍜',
        name: 'Chole Bhature Wala',
        rating: 4.9,
        reviews: 467,
        distance: 1.1,
        description: 'Famous for authentic chole bhature',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400',
        location: { lat: 28.6129, lng: 77.2080 },
        products: [
            { name: 'Chole Bhature', price: 70, unit: 'plate', stock: 50 },
            { name: 'Aloo Tikki', price: 30, unit: 'piece', stock: 60 },
            { name: 'Raj Kachori', price: 60, unit: 'piece', stock: 40 },
            { name: 'Dahi Bhalla', price: 50, unit: 'plate', stock: 45 }
        ],
        hours: '8:00 AM - 2:00 PM, 5:00 PM - 10:00 PM'
    },
    {
        id: 24,
        category: 'dairy',
        categoryIcon: '🥛',
        name: 'Verka Milk Booth',
        rating: 4.6,
        reviews: 178,
        distance: 0.6,
        description: 'Punjab milk dairy products',
        status: 'online',
        image: 'https://images.unsplash.com/photo-1622484211043-e7e2ae6c2d94?w=400',
        location: { lat: 28.6152, lng: 77.2103 },
        products: [
            { name: 'Verka Milk', price: 58, unit: 'litre', stock: 90 },
            { name: 'Paneer Cubes', price: 380, unit: 'kg', stock: 25 },
            { name: 'Mishti Doi', price: 40, unit: 'cup', stock: 50 },
            { name: 'Chaas', price: 15, unit: 'glass', stock: 60 }
        ],
        hours: '6:00 AM - 10:00 PM'
    },
    {
        id: 25,
        category: 'bakery',
        categoryIcon: '🥖',
        name: 'Royal Bakery House',
        rating: 4.7,
        reviews: 223,
        distance: 1.6,
        description: 'Premium cakes and pastries',
        status: 'offline',
        image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=400',
        location: { lat: 28.6128, lng: 77.2079 },
        products: [
            { name: 'Black Forest Cake', price: 600, unit: 'kg', stock: 8 },
            { name: 'Pastries', price: 60, unit: 'piece', stock: 30 },
            { name: 'Patties', price: 25, unit: 'piece', stock: 50 },
            { name: 'Plum Cake', price: 450, unit: 'piece', stock: 10 }
        ],
        hours: '8:00 AM - 9:00 PM'
    }
];

// State management
let filteredVendors = [...mockVendors];
let currentView = 'map';
let filters = {
    categories: [],
    distance: 2000,
    rating: 0,
    openNow: false,
    searchQuery: ''
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    renderVendors();
    updateVendorCount();
}

// Event Listeners
function setupEventListeners() {
    // View toggle
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchView(this.dataset.view);
        });
    });

    // Category filters
    const categoryFilters = document.getElementById('categoryFilters');
    categoryFilters.addEventListener('change', handleCategoryFilter);

    // Distance filter
    const distanceRange = document.getElementById('distanceRange');
    distanceRange.addEventListener('input', function() {
        const distance = parseFloat(this.value) / 1000;
        document.getElementById('distanceValue').textContent = distance.toFixed(1) + ' km';
    });

    // Apply filters button
    document.getElementById('applyFilters').addEventListener('click', applyFilters);

    // Search
    document.querySelector('.search-btn').addEventListener('click', handleSearch);
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') handleSearch();
    });

    // Sort by
    document.getElementById('sortBy').addEventListener('change', function() {
        sortVendors(this.value);
    });

    // Modal close
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').classList.remove('active');
        });
    });

    // Click outside modal to close
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });
}

// Handle category filter
function handleCategoryFilter(e) {
    const checkbox = e.target;
    if (checkbox.value === 'all') {
        // If "All" is checked, uncheck others
        if (checkbox.checked) {
            document.querySelectorAll('[data-category]').forEach(cb => {
                cb.checked = false;
            });
        }
    } else if (checkbox.dataset.category) {
        // If any specific category is checked, uncheck "All"
        if (checkbox.checked) {
            document.querySelector('input[value="all"]').checked = false;
        }
    }
}

// Switch between map and list view
function switchView(view) {
    currentView = view;
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-view="${view}"]`).classList.add('active');

    if (view === 'map') {
        document.getElementById('mapView').style.display = 'block';
        document.getElementById('listView').style.display = 'none';
    } else {
        document.getElementById('mapView').style.display = 'none';
        document.getElementById('listView').style.display = 'block';
        renderVendors();
    }
}

// Apply filters
function applyFilters() {
    // Get selected categories
    const selectedCategories = [];
    const allChecked = document.querySelector('input[value="all"]').checked;
    
    if (!allChecked) {
        document.querySelectorAll('[data-category]:checked').forEach(cb => {
            selectedCategories.push(cb.dataset.category);
        });
    }

    // Get other filter values
    const distance = parseFloat(document.getElementById('distanceRange').value) / 1000;
    const rating = parseFloat(document.getElementById('ratingFilter').value);
    const openNow = document.getElementById('openNow').checked;

    // Update filters
    filters.categories = selectedCategories;
    filters.distance = distance;
    filters.rating = rating;
    filters.openNow = openNow;

    // Filter vendors
    filteredVendors = mockVendors.filter(vendor => {
        // Category filter
        if (filters.categories.length > 0 && !filters.categories.includes(vendor.category)) {
            return false;
        }

        // Distance filter
        if (vendor.distance > filters.distance) {
            return false;
        }

        // Rating filter
        if (filters.rating > 0 && vendor.rating < filters.rating) {
            return false;
        }

        // Open now filter
        if (filters.openNow && vendor.status !== 'online') {
            return false;
        }

        // Search query filter
        if (filters.searchQuery) {
            const query = filters.searchQuery.toLowerCase();
            const matchesName = vendor.name.toLowerCase().includes(query);
            const matchesDescription = vendor.description.toLowerCase().includes(query);
            const matchesProducts = vendor.products.some(p => 
                p.name.toLowerCase().includes(query)
            );
            
            if (!matchesName && !matchesDescription && !matchesProducts) {
                return false;
            }
        }

        return true;
    });

    renderVendors();
    updateVendorCount();
}

// Handle search
function handleSearch() {
    filters.searchQuery = document.getElementById('searchInput').value;
    applyFilters();
}

// Sort vendors
function sortVendors(sortBy) {
    switch(sortBy) {
        case 'distance':
            filteredVendors.sort((a, b) => a.distance - b.distance);
            break;
        case 'rating':
            filteredVendors.sort((a, b) => b.rating - a.rating);
            break;
        case 'reviews':
            filteredVendors.sort((a, b) => b.reviews - a.reviews);
            break;
    }
    renderVendors();
}

// Render vendors in list view
function renderVendors() {
    const vendorsList = document.getElementById('vendorsList');
    vendorsList.innerHTML = '';

    if (filteredVendors.length === 0) {
        vendorsList.innerHTML = `
            <div class="text-center" style="grid-column: 1 / -1; padding: 3rem;">
                <p style="font-size: 3rem; margin-bottom: 1rem;">🔍</p>
                <h3>No vendors found</h3>
                <p style="color: var(--gray);">Try adjusting your filters</p>
            </div>
        `;
        return;
    }

    filteredVendors.forEach(vendor => {
        const vendorCard = createVendorCard(vendor);
        vendorsList.appendChild(vendorCard);
    });
}

// Create vendor card element
function createVendorCard(vendor) {
    const card = document.createElement('div');
    card.className = 'vendor-card';
    card.onclick = () => showVendorDetails(vendor);

    const stars = '⭐'.repeat(Math.floor(vendor.rating));
    const statusClass = vendor.status === 'online' ? 'online' : 'offline';
    const statusText = vendor.status === 'online' ? 'Open Now' : 'Closed';

    card.innerHTML = `
        ${vendor.image ? `<div class="vendor-image" style="width: 100%; height: 180px; overflow: hidden; border-radius: var(--border-radius) var(--border-radius) 0 0; margin: -1.5rem -1.5rem 1rem -1.5rem;">
            <img src="${vendor.image}" alt="${vendor.name}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.parentElement.style.display='none'">
        </div>` : ''}
        <div class="vendor-header">
            <div class="vendor-category">${vendor.categoryIcon}</div>
            <div class="vendor-distance">📍 ${vendor.distance} km</div>
        </div>
        <div class="vendor-info">
            <h3>${vendor.name}</h3>
            <div class="vendor-rating">
                <span class="stars">${stars}</span>
                <span>${vendor.rating}</span>
                <span style="color: var(--gray);">(${vendor.reviews} reviews)</span>
            </div>
            <p class="vendor-description">${vendor.description}</p>
            <div class="vendor-status">
                <span class="status-dot ${statusClass}"></span>
                <span>${statusText} • ${vendor.hours}</span>
            </div>
        </div>
    `;

    return card;
}

// Show vendor details modal
function showVendorDetails(vendor) {
    const modal = document.getElementById('vendorModal');
    const detailsContainer = document.getElementById('vendorDetails');

    const stars = '⭐'.repeat(Math.floor(vendor.rating));
    const statusClass = vendor.status === 'online' ? 'online' : 'offline';
    const statusText = vendor.status === 'online' ? 'Open Now' : 'Closed';

    let productsHTML = vendor.products.map(product => `
        <div class="product-item" style="padding: 1rem; background: var(--gray-lighter); border-radius: var(--border-radius); margin-bottom: 0.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <strong>${product.name}</strong>
                    <div style="color: var(--gray); font-size: 0.875rem;">Stock: ${product.stock} ${product.unit}</div>
                </div>
                <div>
                    <div style="font-size: 1.25rem; font-weight: 700; color: var(--primary-color);">₹${product.price}</div>
                    <div style="font-size: 0.875rem; color: var(--gray);">per ${product.unit}</div>
                </div>
            </div>
        </div>
    `).join('');

    detailsContainer.innerHTML = `
        ${vendor.image ? `<div style="width: 100%; height: 250px; overflow: hidden; border-radius: var(--border-radius); margin-bottom: 1.5rem;">
            <img src="${vendor.image}" alt="${vendor.name}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.parentElement.style.display='none'">
        </div>` : ''}
        <div style="margin-bottom: 1.5rem;">
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                <div style="font-size: 3rem;">${vendor.categoryIcon}</div>
                <div style="flex: 1;">
                    <h2 style="margin-bottom: 0.5rem;">${vendor.name}</h2>
                    <div class="vendor-rating" style="margin-bottom: 0.5rem;">
                        <span class="stars">${stars}</span>
                        <span>${vendor.rating}</span>
                        <span style="color: var(--gray);">(${vendor.reviews} reviews)</span>
                    </div>
                    <div class="vendor-status">
                        <span class="status-dot ${statusClass}"></span>
                        <span>${statusText}</span>
                    </div>
                </div>
            </div>
            <p style="color: var(--gray); margin-bottom: 1rem;">${vendor.description}</p>
            <div style="display: flex; gap: 1rem; color: var(--gray); font-size: 0.875rem;">
                <div>📍 ${vendor.distance} km away</div>
                <div>🕐 ${vendor.hours}</div>
            </div>
        </div>

        <div style="margin-bottom: 1.5rem;">
            <h3 style="margin-bottom: 1rem;">Available Products</h3>
            ${productsHTML}
        </div>

        <div style="display: flex; gap: 1rem;">
            <button class="btn btn-primary" style="flex: 1;" onclick="showPreOrderForm(${vendor.id})">
                🛒 Pre-Order
            </button>
            <button class="btn btn-secondary" onclick="signalInterest(${vendor.id})">
                👋 Signal Interest
            </button>
        </div>
    `;

    modal.classList.add('active');
}

// Show pre-order form
function showPreOrderForm(vendorId) {
    const vendor = mockVendors.find(v => v.id === vendorId);
    const modal = document.getElementById('preOrderModal');
    const formContainer = document.getElementById('preOrderForm');

    let productsOptions = vendor.products.map(product => `
        <option value="${product.name}">${product.name} - ₹${product.price} per ${product.unit}</option>
    `).join('');

    formContainer.innerHTML = `
        <h2 style="margin-bottom: 1.5rem;">Pre-Order from ${vendor.name}</h2>
        <div class="form-group">
            <label for="preOrderProduct">Select Product</label>
            <select id="preOrderProduct" class="form-control">
                ${productsOptions}
            </select>
        </div>
        <div class="form-group">
            <label for="preOrderQuantity">Quantity</label>
            <input type="number" id="preOrderQuantity" class="form-control" value="1" min="1">
        </div>
        <div class="form-group">
            <label for="preOrderTime">Pickup Time</label>
            <input type="time" id="preOrderTime" class="form-control">
        </div>
        <div class="form-group">
            <label for="preOrderNotes">Special Instructions (Optional)</label>
            <textarea id="preOrderNotes" class="form-control" rows="3" placeholder="Any special requests..."></textarea>
        </div>
        <div style="background: var(--gray-lighter); padding: 1rem; border-radius: var(--border-radius); margin-bottom: 1rem;">
            <p style="font-size: 0.875rem; color: var(--gray);">
                <strong>Note:</strong> Your identity remains anonymous. The vendor will only see your order details and pickup time.
            </p>
        </div>
        <div style="display: flex; gap: 1rem;">
            <button class="btn btn-primary" style="flex: 1;" onclick="submitPreOrder(${vendorId})">
                Confirm Pre-Order
            </button>
            <button class="btn btn-secondary" onclick="closePreOrderModal()">
                Cancel
            </button>
        </div>
    `;

    document.getElementById('vendorModal').classList.remove('active');
    modal.classList.add('active');
}

// Signal interest
function signalInterest(vendorId) {
    alert('Interest signaled! The vendor has been notified of potential customer interest.');
    document.getElementById('vendorModal').classList.remove('active');
}

// Submit pre-order
function submitPreOrder(vendorId) {
    const product = document.getElementById('preOrderProduct').value;
    const quantity = document.getElementById('preOrderQuantity').value;
    const time = document.getElementById('preOrderTime').value;
    
    if (!time) {
        alert('Please select a pickup time');
        return;
    }

    alert(`Pre-order confirmed!\n\nProduct: ${product}\nQuantity: ${quantity}\nPickup Time: ${time}\n\nYou'll receive a notification when the order is ready.`);
    closePreOrderModal();
}

// Close pre-order modal
function closePreOrderModal() {
    document.getElementById('preOrderModal').classList.remove('active');
}

// Update vendor count
function updateVendorCount() {
    document.getElementById('vendorCount').textContent = filteredVendors.length;
}

// Initial render
applyFilters();
