const booksData = [
    {id:1, title:"The Shadow Realm", author:"Elena Voss", price:1299, genre:"Fantasy", image:"https://picsum.photos/id/1015/400/520", isNew:true},
    {id:2, title:"Digital Dreams", author:"Marcus Hale", price:999, genre:"Sci-Fi", image:"https://picsum.photos/id/201/400/520", isNew:true},
    {id:3, title:"Whispers of the Wind", author:"Sophia Lang", price:799, genre:"Romance", image:"https://picsum.photos/id/251/400/520"},
    {id:4, title:"Mindful Mastery", author:"Dr. Liam Chen", price:1499, genre:"Self-Help", image:"https://picsum.photos/id/301/400/520", isNew:true},
    {id:5, title:"Echoes of Eternity", author:"Isabella Ruiz", price:1099, genre:"Mystery", image:"https://picsum.photos/id/401/400/520"},
    {id:6, title:"The Last Algorithm", author:"Theo Kane", price:1199, genre:"Sci-Fi", image:"https://picsum.photos/id/501/400/520"},
    {id:7, title:"The Forgotten Empire", author:"James Mwangi", price:1599, genre:"History", image:"https://picsum.photos/id/870/400/520"},
    {id:8, title:"Daughters of the Nile", author:"Amina Khalid", price:899, genre:"Fiction", image:"https://picsum.photos/id/1005/400/520"},
    {id:9, title:"Blood on the Ballot", author:"Kevin Ochieng", price:1299, genre:"Thriller", image:"https://picsum.photos/id/133/400/520"},
    {id:10, title:"The Last King of Kongo", author:"Dr. Grace Wanjiku", price:1799, genre:"History", image:"https://picsum.photos/id/160/400/520"},
    {id:11, title:"Silent Voices", author:"Fatuma Hassan", price:999, genre:"Biography", image:"https://picsum.photos/id/1009/400/520"},
    {id:12, title:"The Midnight Library", author:"Matt Haig", price:1399, genre:"Fiction", image:"https://picsum.photos/id/201/400/520"}
];

let cart = [];
let currentUser = null;
let currentQuoteIndex = 0;
let currentGenreFilter = 'all';
let isSearching = false;

const quotes = [
    {text: "A room without books is like a body without a soul.", author: "Marcus Tullius Cicero"},
    {text: "There is no friend as loyal as a book.", author: "Ernest Hemingway"},
    {text: "Books are the mirrors of the soul.", author: "Virginia Woolf"}
];

const blogPosts = [
    {title: "10 Fantasy Books That Will Transport You to Another World", date: "April 10, 2026", excerpt: "From hidden realms to ancient magic...", image: "https://picsum.photos/id/1016/600/400"},
    {title: "Why Reading Fiction Makes You More Empathetic", date: "April 7, 2026", excerpt: "Science shows that regular readers develop stronger empathy.", image: "https://picsum.photos/id/201/600/400"},
    {title: "How to Build a Reading Habit That Actually Lasts", date: "April 3, 2026", excerpt: "Practical tips from authors who read 100+ books yearly.", image: "https://picsum.photos/id/251/600/400"}
];

function renderBooks(containerId, books) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    if (books.length === 0) {
        container.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:60px 20px;color:#94a3b8;font-size:1.1rem;">No books found matching your search.</p>`;
        return;
    }
    books.forEach(book => {
        const div = document.createElement('div');
        div.className = 'book-card';
        div.innerHTML = `
            <img src="${book.image}" alt="${book.title}">
            <div class="book-info">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
                <div class="price">KSh ${book.price}</div>
                <button onclick="event.stopImmediatePropagation(); showBookModal(${book.id});" class="btn btn-primary full">View Details</button>
            </div>`;
        container.appendChild(div);
    });
}

function filterByGenre(genre) {
    currentGenreFilter = genre;
    document.querySelectorAll('.genre-btn').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.trim() === (genre === 'all' ? 'All Books' : genre));
    });
    resetSearch();
    let filtered = booksData;
    if (genre !== 'all') filtered = booksData.filter(b => b.genre === genre);
    renderBooks('books-grid', filtered);
}

function showBookModal(id) {
    if (!currentUser) {
        alert("Please sign in or create an account to view book details.");
        showLoginModal();
        return;
    }
    const book = booksData.find(b => b.id === id);
    const html = `
        <img src="${book.image}" style="width:100%; border-radius:16px; margin-bottom:20px;">
        <h3>${book.title}</h3>
        <p style="color:#94a3b8;">by ${book.author} • ${book.genre}</p>
        <p style="font-size:2rem; font-weight:bold; color:#a78bfa; margin:20px 0;">KSh ${book.price}</p>
        <button onclick="addToCart(${book.id}); hideModal('book-modal');" class="btn btn-primary full">Add to Cart</button>
    `;
    document.getElementById('book-detail-content').innerHTML = html;
    document.getElementById('book-modal').style.display = 'flex';
}

function addToCart(id) {
    if (!currentUser) {
        alert("Please sign in to add books to cart.");
        showLoginModal();
        return;
    }
    const book = booksData.find(b => b.id === id);
    if (book) {
        cart.push(book);
        document.getElementById('cart-count').textContent = cart.length;
        alert(`${book.title} added to cart!`);
    }
}

function showCart() {
    if (!currentUser) {
        alert("Please sign in to view your cart.");
        showLoginModal();
        return;
    }
    if (cart.length === 0) return alert("Your cart is empty.");

    let total = cart.reduce((sum, b) => sum + b.price, 0);
    let itemsHTML = cart.map((book, index) => `
        <div class="cart-item">
            <span>${book.title} - KSh ${book.price}</span>
            <button onclick="removeFromCart(${index});" class="remove-btn">✕</button>
        </div>
    `).join('');

    document.getElementById('cart-items-list').innerHTML = itemsHTML;
    document.getElementById('cart-total-amount').textContent = `KSh ${total}`;
    document.getElementById('cart-total-items').textContent = `(${cart.length} items)`;
    document.getElementById('cart-modal').style.display = 'flex';
}

function removeFromCart(index) {
    cart.splice(index, 1);
    document.getElementById('cart-count').textContent = cart.length;
    showCart();
}

function proceedToPayment() {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, b) => sum + b.price, 0);

    alert(`✅ Payment Instructions:\n\nSend KSh ${total} to Safaricom Till Number:\n38993770 (GEOFFREY MUEMA)\n\nAfter payment your books will download automatically.`);

    setTimeout(() => {
        alert("✅ Payment confirmed! Downloading all books now...");
        cart.forEach(book => console.log(`Downloaded: ${book.title}`));
        cart = [];
        document.getElementById('cart-count').textContent = '0';
        hideModal('cart-modal');
    }, 1000);
}

function handleSignup() {
    hideModal('signup-modal');
    currentUser = { name: document.getElementById('signup-name').value || "Reader" };
    alert(`Welcome ${currentUser.name}! You can now add to cart and download after payment.`);
}

function handleLogin() {
    hideModal('login-modal');
    currentUser = { name: "Reader" };
    alert("Signed in successfully!");
}

function switchModals(from, to) {
    hideModal(from + '-modal');
    setTimeout(() => document.getElementById(to + '-modal').style.display = 'flex', 300);
}

function hideModal(id) {
    document.getElementById(id).style.display = 'none';
}

function filterBooks() {
    const term = document.getElementById('search-input').value.toLowerCase().trim();
    if (!term) {
        resetSearch();
        return;
    }

    isSearching = true;

    let filtered = booksData.filter(b => 
        b.title.toLowerCase().includes(term) || 
        b.author.toLowerCase().includes(term)
    );

    if (currentGenreFilter !== 'all') {
        filtered = filtered.filter(b => b.genre === currentGenreFilter);
    }

    // Hide hero and other sections, show only search results
    document.getElementById('hero').style.display = 'none';
    document.getElementById('new-releases').style.display = 'none';
    document.getElementById('most-read').style.display = 'none';
    document.getElementById('quotes').style.display = 'none';
    document.getElementById('blog').style.display = 'none';
    document.getElementById('catalog').style.display = 'none';
    document.getElementById('search-results').style.display = 'block';

    document.getElementById('search-title').textContent = `Search Results for "${term}"`;
    renderBooks('search-grid', filtered);
}

function resetSearch() {
    isSearching = false;
    document.getElementById('search-input').value = '';
    document.getElementById('hero').style.display = 'flex';
    document.getElementById('new-releases').style.display = 'block';
    document.getElementById('most-read').style.display = 'block';
    document.getElementById('quotes').style.display = 'block';
    document.getElementById('blog').style.display = 'block';
    document.getElementById('catalog').style.display = 'block';
    document.getElementById('search-results').style.display = 'none';

    renderBooks('books-grid', booksData);
}

function renderQuote() {
    const q = quotes[currentQuoteIndex];
    document.getElementById('quote').innerHTML = `<p>"${q.text}"</p><p style="margin-top:20px; color:#a78bfa;">— ${q.author}</p>`;
}

function nextQuote() { currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length; renderQuote(); }
function prevQuote() { currentQuoteIndex = (currentQuoteIndex - 1 + quotes.length) % quotes.length; renderQuote(); }

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.style.display = (menu.style.display === 'flex') ? 'none' : 'flex';
}

function renderBlog() {
    const container = document.getElementById('blog-grid');
    container.innerHTML = blogPosts.map(post => `
        <div class="blog-card">
            <img src="${post.image}" alt="${post.title}">
            <div style="padding:15px;">
                <small style="color:#94a3b8;">${post.date}</small>
                <h3 style="margin:10px 0 8px;">${post.title}</h3>
                <p>${post.excerpt}</p>
            </div>
        </div>
    `).join('');
}

function init() {
    renderBooks('new-grid', booksData.filter(b => b.isNew));
    renderBooks('most-grid', booksData.slice(0,6));
    renderBooks('books-grid', booksData);
    renderQuote();
    renderBlog();

    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', e => { if (e.target === modal) hideModal(modal.id); });
    });
}

window.onload = init;