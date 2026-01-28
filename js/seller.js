// Seller Dashboard JavaScript

// Mock data for vendor profile
let vendorProfile = {
    id: 1,
    category: 'vegetables',
    description: 'Fresh farm vegetables delivered daily',
    contactNumber: '',
    openTime: '08:00',
    closeTime: '20:00',
    location: { lat: null, lng: null },
    isOnline: true
};

// Mock data for products
let products = [
    { id: 1, name: 'Tomatoes', price: 40, unit: 'kg', stock: 50 },
    { id: 2, name: 'Onions', price: 30, unit: 'kg', stock: 100 },
    { id: 3, name: 'Potatoes', price: 25, unit: 'kg', stock: 150 }
];

let nextProductId = 4;

// Mock data for orders
let orders = [
    {
        id: 'ORD001',
        product: 'Tomatoes',
        quantity: 2,
        unit: 'kg',
        pickupTime: '18:00',
        status: 'pending',
        timestamp: new Date().toISOString(),
        notes: 'Please select fresh ones'
    },
    {
        id: 'ORD002',
        product: 'Onions',
        quantity: 5,
        unit: 'kg',
        pickupTime: '19:00',
        status: 'accepted',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        notes: ''
    }
];

// Mock data for reviews
let reviews = [
    {
        id: 1,
        author: 'Anonymous User',
        rating: 5,
        comment: 'Fresh vegetables and great prices!',
        date: '2 days ago'
    },
    {
        id: 2,
        author: 'Anonymous User',
        rating: 4,
        comment: 'Good quality, would recommend.',
        date: '1 week ago'
    },
    {
        id: 3,
        author: 'Anonymous User',
        rating: 5,
        comment: 'Always fresh and the vendor is very friendly.',
        date: '2 weeks ago'
    }
];

// Mock data for analytics
let stats = {
    views: 124,
    orders: 2,
    rating: 4.5,
    revenue: 450
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    loadDashboard();
    updateStats();
}

// Event Listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            showSection(section);
        });
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        if (confirm('Are you sure you want to logout?')) {
            window.location.href = 'index.html';
        }
    });

    // Profile form
    document.getElementById('saveProfile').addEventListener('click', saveProfile);

    // Location
    document.getElementById('updateLocation').addEventListener('click', updateLocation);
    document.getElementById('useCurrentLocation').addEventListener('click', useCurrentLocation);

    // Products
    document.getElementById('addProductBtn').addEventListener('click', showAddProductForm);
    document.getElementById('saveProduct').addEventListener('click', saveProduct);
    document.getElementById('cancelProduct').addEventListener('click', hideAddProductForm);

    // Availability toggle
    document.getElementById('toggleAvailability').addEventListener('click', toggleAvailability);

    // Orders filter
    document.querySelectorAll('.orders-filter .filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.orders-filter .filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterOrders(this.dataset.status);
        });
    });
}

// Show section
function showSection(sectionId) {
    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');

    // Update sections
    document.querySelectorAll('.dashboard-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    // Load section data
    switch(sectionId) {
        case 'overview':
            loadDashboard();
            break;
        case 'profile':
            loadProfile();
            break;
        case 'location':
            loadLocation();
            break;
        case 'products':
            loadProducts();
            break;
        case 'orders':
            loadOrders('all');
            break;
        case 'reviews':
            loadReviews();
            break;
        case 'analytics':
            loadAnalytics();
            break;
    }
}

// Make showSection globally accessible
window.showSection = showSection;

// Update statistics
function updateStats() {
    document.getElementById('viewsCount').textContent = stats.views;
    document.getElementById('ordersCount').textContent = stats.orders;
    document.getElementById('ratingAvg').textContent = stats.rating.toFixed(1);
    document.getElementById('revenueToday').textContent = '₹' + stats.revenue;
}

// Load dashboard
function loadDashboard() {
    updateStats();
    loadRecentActivity();
}

// Load recent activity
function loadRecentActivity() {
    const activityList = document.getElementById('activityList');
    
    const activities = [
        { icon: '👥', text: 'New profile view', time: '5 minutes ago' },
        { icon: '🛍️', text: 'New pre-order received', time: '20 minutes ago' },
        { icon: '⭐', text: 'New 5-star review', time: '1 hour ago' },
        { icon: '📦', text: 'Product stock updated', time: '2 hours ago' }
    ];

    activityList.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <span style="font-size: 1.5rem;">${activity.icon}</span>
                <div>
                    <div style="font-weight: 500;">${activity.text}</div>
                    <div style="font-size: 0.875rem; color: var(--gray);">${activity.time}</div>
                </div>
            </div>
        </div>
    `).join('');
}

// Load profile
function loadProfile() {
    document.getElementById('vendorCategory').value = vendorProfile.category;
    document.getElementById('vendorDescription').value = vendorProfile.description;
    document.getElementById('contactNumber').value = vendorProfile.contactNumber;
    document.getElementById('openTime').value = vendorProfile.openTime;
    document.getElementById('closeTime').value = vendorProfile.closeTime;
}

// Save profile
function saveProfile() {
    vendorProfile.category = document.getElementById('vendorCategory').value;
    vendorProfile.description = document.getElementById('vendorDescription').value;
    vendorProfile.contactNumber = document.getElementById('contactNumber').value;
    vendorProfile.openTime = document.getElementById('openTime').value;
    vendorProfile.closeTime = document.getElementById('closeTime').value;

    alert('Profile updated successfully!');
}

// Load location
function loadLocation() {
    if (vendorProfile.location.lat && vendorProfile.location.lng) {
        document.getElementById('lat').textContent = vendorProfile.location.lat.toFixed(6);
        document.getElementById('lng').textContent = vendorProfile.location.lng.toFixed(6);
    }
}

// Update location
function updateLocation() {
    const lat = prompt('Enter latitude:');
    const lng = prompt('Enter longitude:');
    
    if (lat && lng) {
        vendorProfile.location.lat = parseFloat(lat);
        vendorProfile.location.lng = parseFloat(lng);
        
        document.getElementById('lat').textContent = vendorProfile.location.lat.toFixed(6);
        document.getElementById('lng').textContent = vendorProfile.location.lng.toFixed(6);
        
        alert('Location updated successfully!');
    }
}

// Use current location
function useCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                vendorProfile.location.lat = position.coords.latitude;
                vendorProfile.location.lng = position.coords.longitude;
                
                document.getElementById('lat').textContent = vendorProfile.location.lat.toFixed(6);
                document.getElementById('lng').textContent = vendorProfile.location.lng.toFixed(6);
                
                alert('Current location set successfully!');
            },
            function(error) {
                alert('Error getting location: ' + error.message);
            }
        );
    } else {
        alert('Geolocation is not supported by this browser.');
    }
}

// Toggle availability
function toggleAvailability() {
    vendorProfile.isOnline = !vendorProfile.isOnline;
    const btn = document.getElementById('toggleAvailability');
    
    if (vendorProfile.isOnline) {
        btn.textContent = '🔴 Go Offline';
        btn.classList.remove('btn-secondary');
        btn.classList.add('btn-primary');
    } else {
        btn.textContent = '🟢 Go Online';
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-secondary');
    }
    
    alert(vendorProfile.isOnline ? 'You are now visible to customers' : 'You are now offline');
}

// Load products
function loadProducts() {
    const productsList = document.getElementById('productsList');
    
    if (products.length === 0) {
        productsList.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--gray);">
                <p style="font-size: 3rem; margin-bottom: 1rem;">📦</p>
                <h3>No products added yet</h3>
                <p>Click "Add New Product" to get started</p>
            </div>
        `;
        return;
    }

    productsList.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-name">${product.name}</div>
            <div class="product-price">₹${product.price}</div>
            <div class="product-stock">Stock: ${product.stock} ${product.unit}</div>
            <div class="product-actions">
                <button class="btn-icon" onclick="editProduct(${product.id})" title="Edit">✏️</button>
                <button class="btn-icon" onclick="deleteProduct(${product.id})" title="Delete">🗑️</button>
            </div>
        </div>
    `).join('');
}

// Show add product form
function showAddProductForm() {
    document.getElementById('addProductForm').style.display = 'block';
    document.getElementById('addProductBtn').style.display = 'none';
    clearProductForm();
}

// Hide add product form
function hideAddProductForm() {
    document.getElementById('addProductForm').style.display = 'none';
    document.getElementById('addProductBtn').style.display = 'block';
    clearProductForm();
}

// Clear product form
function clearProductForm() {
    document.getElementById('productName').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productUnit').value = 'kg';
    document.getElementById('productStock').value = '';
}

// Save product
function saveProduct() {
    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const unit = document.getElementById('productUnit').value;
    const stock = parseInt(document.getElementById('productStock').value);

    if (!name || !price || !stock) {
        alert('Please fill in all fields');
        return;
    }

    products.push({
        id: nextProductId++,
        name,
        price,
        unit,
        stock
    });

    hideAddProductForm();
    loadProducts();
    alert('Product added successfully!');
}

// Edit product
window.editProduct = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const name = prompt('Product name:', product.name);
    const price = prompt('Price:', product.price);
    const stock = prompt('Stock:', product.stock);

    if (name && price && stock) {
        product.name = name;
        product.price = parseFloat(price);
        product.stock = parseInt(stock);
        loadProducts();
        alert('Product updated successfully!');
    }
};

// Delete product
window.deleteProduct = function(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(p => p.id !== productId);
        loadProducts();
        alert('Product deleted successfully!');
    }
};

// Load orders
function loadOrders(status) {
    const ordersList = document.getElementById('ordersList');
    
    let filteredOrders = orders;
    if (status !== 'all') {
        filteredOrders = orders.filter(order => order.status === status);
    }

    if (filteredOrders.length === 0) {
        ordersList.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--gray);">
                <p style="font-size: 3rem; margin-bottom: 1rem;">📋</p>
                <h3>No orders found</h3>
                <p>Orders will appear here when customers place pre-orders</p>
            </div>
        `;
        return;
    }

    ordersList.innerHTML = filteredOrders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <div class="order-id">${order.id}</div>
                    <div style="color: var(--gray); font-size: 0.875rem;">${order.timestamp}</div>
                </div>
                <span class="order-status ${order.status}">${order.status.toUpperCase()}</span>
            </div>
            <div class="order-items">
                <div><strong>Product:</strong> ${order.product}</div>
                <div><strong>Quantity:</strong> ${order.quantity} ${order.unit}</div>
                <div><strong>Pickup Time:</strong> ${order.pickupTime}</div>
                ${order.notes ? `<div><strong>Notes:</strong> ${order.notes}</div>` : ''}
            </div>
            ${order.status === 'pending' ? `
                <div class="order-actions">
                    <button class="btn btn-primary btn-small" onclick="acceptOrder('${order.id}')">Accept</button>
                    <button class="btn btn-secondary btn-small" onclick="rejectOrder('${order.id}')">Reject</button>
                </div>
            ` : order.status === 'accepted' ? `
                <div class="order-actions">
                    <button class="btn btn-primary btn-small" onclick="completeOrder('${order.id}')">Mark Complete</button>
                </div>
            ` : ''}
        </div>
    `).join('');
}

// Filter orders
function filterOrders(status) {
    loadOrders(status);
}

// Accept order
window.acceptOrder = function(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = 'accepted';
        loadOrders('all');
        alert('Order accepted! Customer has been notified.');
    }
};

// Reject order
window.rejectOrder = function(orderId) {
    if (confirm('Are you sure you want to reject this order?')) {
        orders = orders.filter(o => o.id !== orderId);
        loadOrders('all');
        alert('Order rejected.');
    }
};

// Complete order
window.completeOrder = function(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = 'completed';
        loadOrders('all');
        alert('Order marked as complete!');
    }
};

// Load reviews
function loadReviews() {
    const reviewsList = document.getElementById('reviewsList');
    const overallRating = document.getElementById('overallRating');
    const overallStars = document.getElementById('overallStars');
    const totalReviews = document.getElementById('totalReviews');

    // Calculate average rating
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    overallRating.textContent = avgRating.toFixed(1);
    overallStars.textContent = '⭐'.repeat(Math.floor(avgRating));
    totalReviews.textContent = reviews.length;

    if (reviews.length === 0) {
        reviewsList.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--gray);">
                <p style="font-size: 3rem; margin-bottom: 1rem;">⭐</p>
                <h3>No reviews yet</h3>
                <p>Reviews from customers will appear here</p>
            </div>
        `;
        return;
    }

    reviewsList.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <div class="review-author">${review.author}</div>
                <div class="review-date">${review.date}</div>
            </div>
            <div class="stars" style="margin-bottom: 0.5rem;">${'⭐'.repeat(review.rating)}</div>
            <div class="review-content">${review.comment}</div>
        </div>
    `).join('');
}

// Load analytics
function loadAnalytics() {
    // Popular products
    const popularProducts = document.getElementById('popularProducts');
    const topProducts = [
        { name: 'Tomatoes', orders: 45 },
        { name: 'Onions', orders: 38 },
        { name: 'Potatoes', orders: 32 }
    ];

    popularProducts.innerHTML = topProducts.map((product, index) => `
        <div style="padding: 1rem; border-bottom: 1px solid var(--gray-light);">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <div style="font-weight: 600;">${index + 1}. ${product.name}</div>
                    <div style="font-size: 0.875rem; color: var(--gray);">${product.orders} orders</div>
                </div>
                <div style="font-size: 1.5rem;">📈</div>
            </div>
        </div>
    `).join('');
}

// Initialize with overview
showSection('overview');
