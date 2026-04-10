// DOM ELEMENTS
const productTable = document.getElementById("productTable");
const productForm = document.getElementById("productForm");
const darkToggle = document.getElementById("darkToggle");

// STATE
let products = [];
let productId = 1;

async function fetchProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products?limit=10");
        const data = await response.json();
        
        // Transform data ke format yang kita perlukan
        products = data.products.map(p => ({
            id: productId++,
            name: p.title,
            category: p.category,
            price: p.price
        }));
        
        renderTable();
    } catch (error) {
        console.error("Ralat memuatkan data:", error);
        productTable.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; color: #e74c3c;">
                     Gagal memuatkan data. Sila cuba lagi.
                </td>
            </tr>
        `;
    }
}

function renderTable() {
    if (products.length === 0) {
        productTable.innerHTML = `
            <tr>
                <td colspan="4" class="empty-state">
                    <div>
                        <i></i>
                        <p>Tiada produk dijumpai</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    productTable.innerHTML = products.map(product => `
        <tr>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.price.toFixed(2)}</td>
            <td>
                <button class="btn-delete" onclick="deleteProduct(${product.id})">
                    Hapus
                </button>
            </td>
        </tr>
    `).join("");
}

productForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const category = document.getElementById("category").value.trim();
    const price = parseFloat(document.getElementById("price").value);

    if (name && category && price) {
        const newProduct = {
            id: productId++,
            name: name,
            category: category,
            price: price
        };

        products.push(newProduct);
        renderTable();
        productForm.reset();
        
        // Focus kembali ke input pertama
        document.getElementById("name").focus();
    }
});


window.deleteProduct = function(id) {
    if (confirm("Adakah anda pasti mahu menghapus produk ini?")) {
        products = products.filter(p => p.id !== id);
        renderTable();
    }
};


darkToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    
    if (document.body.classList.contains("dark")) {
        darkToggle.textContent = " Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        darkToggle.textContent = " Dark Mode";
        localStorage.setItem("theme", "light");
    }
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    darkToggle.textContent = " Light Mode";
}

fetchProducts();