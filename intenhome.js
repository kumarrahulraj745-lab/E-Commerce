let index = 0;

    function showSlide() {
      const slides = document.querySelector('.slides');
      slides.style.transform = `translateX(-${index * 800}px)`;
    }
    function nextSlide() {
      const totalSlides = document.querySelectorAll('.slide').length;
      index = (index + 1) % totalSlides;
      showSlide();
    }

    function prevSlide() {
      const totalSlides = document.querySelectorAll('.slide').length;
      index = (index - 1 + totalSlides) % totalSlides;
      showSlide();
    }

    setInterval(nextSlide, 3000);
    function selectCategory(category) {
    document.getElementById("output").innerText =
        "You selected: " + category;
}
const products = [
    {
        name: "Smartphone",
        price: "₹15,000",
        image: "file:///C:/Users/kumar/OneDrive/Documents/Desktop/istudioproject/camera8.jpg"
    },
    {
        name: "Headphones",
        price: "₹2,000",
        image: " file:///C:/Users/kumar/OneDrive/Documents/Desktop/istudioproject/camera11.jpg"
    },
    {
        name: "Shoes",
        price: "₹3,500",
        image: " file:///C:/Users/kumar/OneDrive/Documents/Desktop/istudioproject/camera10.jpg"
    },
    {
        name: "Watch",
        price: "₹1,200",
        image: "file:///C:/Users/kumar/OneDrive/Documents/Desktop/istudioproject/camera9.jpg"
    },
    {
      name: "Cloths",
      price: " ₹250",
      image : "file:///C:/Users/kumar/OneDrive/Documents/Desktop/istudioproject/camera12.jpg"
    }
];

// Load products
function loadProducts() {
    const container = document.getElementById("productContainer");

    products.forEach((product, index) => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.price}</p>
                <button onclick="addToCart('${product.name}')">Add to Cart</button>
            </div>
        `;
    });
}

// Add to cart function
function addToCart(productName) {
    document.getElementById("cartMessage").innerText =
        productName + " added to cart!";
}

// Call function on load
window.onload = loadProducts;
  
      
 function showFeature(feature) {
    document.getElementById("featureMessage").innerText =
        feature + " feature selected!";
}
function subscribe() {
    let email = document.getElementById("email").value;

    if (email === "") {
        alert("Please enter your email!");
    } else {
        alert("Subscribed successfully with " + email);
        document.getElementById("email").value = "";
    }
}
// Show button when scrolling down
window.onscroll = function () {
    let btn = document.getElementById("scrollTopBtn");

    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

// Scroll to top smoothly
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}