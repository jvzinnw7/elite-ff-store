// script.js

// Function to manage shopping cart
let cart = [];

function addToCart(product) {
    cart.push(product);
    console.log(`${product.name} has been added to the cart.`);
}

function removeFromCart(productId) {
    cart = cart.filter(product => product.id !== productId);
    console.log(`Product with ID ${productId} has been removed from the cart.`);
}

function getCartItems() {
    return cart;
}

function checkout() {
    // Logic to process checkout
    if (cart.length === 0) {
        console.log('Your cart is empty!');
        return;
    }
    console.log('Checking out with the following items:');
    cart.forEach(product => {
        console.log(`- ${product.name} - $${product.price}`);
    });
    // Clear cart after checkout
    cart = [];
    console.log('Checkout completed!');
}

// Example Product Rendering Function
function renderProduct(product) {
    // Assume there's a function to create HTML elements
    console.log(`Rendering product: ${product.name} - $${product.price}`);
    // Logic to display the product in the UI
}