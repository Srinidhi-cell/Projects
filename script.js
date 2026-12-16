function Book(id, title, author, genre, price, stock) {

    this.id = id;
    this.title = title;
    this.author = author;
    this.genre = genre;
    this.price = price;
    this.stock = stock;

}


let catalogue = [];
let cart = [];
let loggedInUser = null;


// =====================================================
// MODULE 1: BOOK CATALOGUE
// =====================================================

function displayBooks(books) {

    let body = document.getElementById("bookBody");

    body.innerHTML = "";

    for (let i = 0; i < books.length; i++) {

        let row = document.createElement("tr");

        let idCell = document.createElement("td");
        idCell.textContent = books[i].id;

        let titleCell = document.createElement("td");
        titleCell.textContent = books[i].title;

        let authorCell = document.createElement("td");
        authorCell.textContent = books[i].author;

        let genreCell = document.createElement("td");
        genreCell.textContent = books[i].genre;

        let priceCell = document.createElement("td");
        priceCell.textContent = "₹" + books[i].price;

        let stockCell = document.createElement("td");
        stockCell.textContent = books[i].stock;

        let actionCell = document.createElement("td");

        let button = document.createElement("button");
        button.textContent = "Add to Cart";

        button.onclick = function() {
            addToCart(books[i].id);
        };

        actionCell.appendChild(button);

        row.appendChild(idCell);
        row.appendChild(titleCell);
        row.appendChild(authorCell);
        row.appendChild(genreCell);
        row.appendChild(priceCell);
        row.appendChild(stockCell);
        row.appendChild(actionCell);

        body.appendChild(row);
    }
}


function loadBooks() {

    fetch("getbooks.php", { cache: "no-store" })
        .then(response => response.json())
        .then(data => {

            catalogue = data.map(book =>
                new Book(
                    Number(book.id),
                    book.title,
                    book.author,
                    book.genre,
                    Number(book.price),
                    Number(book.stock)
                )
            );

            displayBooks(catalogue);
        })
        .catch(error => {
            console.log("Error loading books:", error);
        });
}

loadBooks();


function searchBooks() {

    let searchText = document.getElementById("searchBox").value.toLowerCase();

    let results = [];

    for (let i = 0; i < catalogue.length; i++) {

        if (
            catalogue[i].title.toLowerCase().includes(searchText) ||
            catalogue[i].author.toLowerCase().includes(searchText)
        ) {
            results.push(catalogue[i]);
        }
    }

    displayBooks(results);
}


function filterBooks() {

    let selectedGenre = document.getElementById("genreFilter").value;

    if (selectedGenre === "All") {

        displayBooks(catalogue);

    } else {

        let results = [];

        for (let i = 0; i < catalogue.length; i++) {

            if (catalogue[i].genre === selectedGenre) {
                results.push(catalogue[i]);
            }
        }

        displayBooks(results);
    }
}


function sortBooks() {

    let choice = document.getElementById("sortPrice").value;

    let sortedBooks = [...catalogue];

    switch (choice) {

        case "low":
            sortedBooks.sort(function(a, b) {
                return a.price - b.price;
            });
            break;

        case "high":
            sortedBooks.sort(function(a, b) {
                return b.price - a.price;
            });
            break;

        case "default":
            sortedBooks = [...catalogue];
            break;
    }

    displayBooks(sortedBooks);
}


// =====================================================
// MODULE 2: CUSTOMER REGISTRATION
// =====================================================

function Customer(name, email, phone, password, pincode, dob, city) {

    this.name = name;
    this.email = email;
    this.phone = phone;
    this.password = password;
    this.pincode = pincode;
    this.dob = dob;
    this.city = city;

}

let namePattern = /^[A-Za-z ]+$/;
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let phonePattern = /^[0-9]{10}$/;
let pinPattern = /^[0-9]{6}$/;
let cityPattern = /^[A-Za-z ]+$/;


function validateRegistration() {

    let name = document.getElementById("customerName").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let pincode = document.getElementById("pincode").value.trim();
    let dob = document.getElementById("dob").value;
    let city = document.getElementById("city").value.trim();

    let valid = true;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("phoneError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("confirmPasswordError").textContent = "";
    document.getElementById("pinError").textContent = "";
    document.getElementById("dobError").textContent = "";
    document.getElementById("cityError").textContent = "";

    if (name === "") {
        document.getElementById("nameError").textContent = "Name is required.";
        valid = false;
    }
    else if (!namePattern.test(name)) {
        document.getElementById("nameError").textContent = "Name should contain only letters.";
        valid = false;
    }

    if (email === "") {
        document.getElementById("emailError").textContent = "Email is required.";
        valid = false;
    }
    else if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent = "Enter a valid email address.";
        valid = false;
    }

    if (phone === "") {
        document.getElementById("phoneError").textContent = "Phone number is required.";
        valid = false;
    }
    else if (!phonePattern.test(phone)) {
        document.getElementById("phoneError").textContent = "Phone number must contain 10 digits.";
        valid = false;
    }

    if (password === "") {
        document.getElementById("passwordError").textContent = "Password is required.";
        valid = false;
    }
    else if (password.length < 6) {
        document.getElementById("passwordError").textContent = "Password must contain at least 6 characters.";
        valid = false;
    }

    if (confirmPassword === "") {
        document.getElementById("confirmPasswordError").textContent = "Please confirm your password.";
        valid = false;
    }
    else if (password !== confirmPassword) {
        document.getElementById("confirmPasswordError").textContent = "Passwords do not match.";
        valid = false;
    }

    if (pincode === "") {
        document.getElementById("pinError").textContent = "PIN code is required.";
        valid = false;
    }
    else if (!pinPattern.test(pincode)) {
        document.getElementById("pinError").textContent = "PIN code must contain 6 digits.";
        valid = false;
    }

    if (dob === "") {
        document.getElementById("dobError").textContent = "Please select your date of birth.";
        valid = false;
    }

    if (city === "") {
        document.getElementById("cityError").textContent = "City is required.";
        valid = false;
    }
    else if (!cityPattern.test(city)) {
        document.getElementById("cityError").textContent = "City should contain only letters.";
        valid = false;
    }

    if (!valid) {
        let message = document.getElementById("registrationMessage");
        message.style.color = "#a33a3a";
        message.textContent = "Please fill in all fields correctly before registering.";
        return false;
    }

    let formData = new FormData();

    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("password", password);
    formData.append("pincode", pincode);
    formData.append("dob", dob);
    formData.append("city", city);

    fetch("register.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        let message = document.getElementById("registrationMessage");

        if (data.success) {
            message.style.color = "#6b8e5a";
            message.textContent = data.message;
            document.getElementById("registrationForm").reset();
        } else {
            message.style.color = "#a33a3a";
            message.textContent = data.message;
        }
    })
    .catch(error => {
        console.log("FETCH ERROR:", error);

        let message = document.getElementById("registrationMessage");
        message.style.color = "#a33a3a";
        message.textContent = "Something went wrong. Please try again.";
    });

    return false;
}


// =====================================================
// MODULE: AUTHENTICATION
// =====================================================

function updateAuthUI() {

    let status = document.getElementById("userStatus");
    let logoutBtn = document.getElementById("logoutButton");
    let loginSection = document.querySelector(".login");

    if (loggedInUser) {
        status.textContent = "Signed in as " + loggedInUser.name;
        logoutBtn.style.display = "inline-block";
        loginSection.style.display = "none";
    } else {
        status.textContent = "Not signed in";
        logoutBtn.style.display = "none";
        loginSection.style.display = "block";
        document.getElementById("loginPassword").value = "";
    }
}


function checkSession() {

    fetch("checksession.php", { cache: "no-store" })
        .then(response => response.json())
        .then(data => {

            loggedInUser = data.loggedIn
                ? { name: data.name, email: data.email }
                : null;

            updateAuthUI();
        })
        .catch(error => {
            console.log("Session check error:", error);
        });
}


function resetBillSummary() {

    let ids = ["subtotal", "discount", "genreDiscount", "gst", "shipping", "finalAmount"];

    for (let i = 0; i < ids.length; i++) {
        document.getElementById(ids[i]).textContent = "₹0.00";
    }
}


function loginUser() {

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value;

    if (email === "" || password === "") {
        alert("Please enter both email and password.");
        return;
    }

    let formData = new FormData();

    formData.append("email", email);
    formData.append("password", password);

    fetch("login.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.json())
    .then(data => {

        if (data.success) {

            loggedInUser = {
                name: data.name,
                email: data.email
            };

            updateAuthUI();
            alert("Login successful!");

        } else {
            alert(data.message);
        }

    })
    .catch(error => {
        console.log("Login error:", error);
    });
}


function logoutUser() {

    if (!confirm("Are you sure you want to log out?")) {
        return;
    }

    fetch("logout.php", {
        method: "POST",
        cache: "no-store"
    })
    .then(response => response.json())
    .then(data => {

        if (!data.success) {
            throw new Error("Server did not confirm logout.");
        }

        loggedInUser = null;
        cart = [];

        displayCart();
        resetBillSummary();

        document.getElementById("loginEmail").value = "";
        document.getElementById("loginPassword").value = "";
        document.getElementById("loginMessage").textContent = "";

        updateAuthUI();

        alert("You have been logged out.");
    })
    .catch(error => {
        console.log("Logout error:", error);
        alert("Could not log out. Please try again.");
    });
}


// Restore sign-in state on page load
checkSession();


// =====================================================
// MODULE 3: CART & QUANTITY HANDLING
// =====================================================

function CartItem(book, quantity) {

    this.book = book;
    this.quantity = quantity;
    this.total = book.price * quantity;

}


function addToCart(bookId) {

    if (loggedInUser === null) {
        alert("Please sign in to purchase books.");
        return;
    }

    try {

        let quantity = prompt("Enter quantity:");

        if (quantity === null) {
            return;
        }

        quantity = Number(quantity);

        if (isNaN(quantity) || quantity <= 0 || !Number.isInteger(quantity)) {
            throw "Please enter a valid quantity.";
        }

        let book = null;

        for (let i = 0; i < catalogue.length; i++) {

            if (catalogue[i].id === bookId) {
                book = catalogue[i];
                break;
            }

        }

        if (book === null) {
            throw "Book not found.";
        }

        if (quantity > book.stock) {
            throw "Only " + book.stock + " copies are available.";
        }

        let item = new CartItem(book, quantity);

        cart.push(item);

        alert(book.title + " added to cart!");

        displayCart();

    }
    catch (error) {

        alert(error);

    }

}


function displayCart() {

    let cartBody = document.getElementById("cartBody");

    cartBody.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {

        let row = document.createElement("tr");

        let titleCell = document.createElement("td");
        titleCell.textContent = cart[i].book.title;

        let priceCell = document.createElement("td");
        priceCell.textContent = "₹" + cart[i].book.price;

        let quantityCell = document.createElement("td");
        quantityCell.textContent = cart[i].quantity;

        let totalCell = document.createElement("td");
        totalCell.textContent = "₹" + cart[i].total;

        let actionCell = document.createElement("td");

        let removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.onclick = function() {
            removeFromCart(i);
        };

        actionCell.appendChild(removeButton);

        row.appendChild(titleCell);
        row.appendChild(priceCell);
        row.appendChild(quantityCell);
        row.appendChild(totalCell);
        row.appendChild(actionCell);

        cartBody.appendChild(row);
    }

}


function removeFromCart(index) {

    let answer = confirm("Do you want to remove this book from the cart?");

    if (answer) {

        cart.splice(index, 1);

        displayCart();

    }

}


// =====================================================
// MODULE 4: BILLING ENGINE
// =====================================================

function calculateBill() {

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    let subtotal = cart.reduce(function(sum, item) {
        return sum + item.total;
    }, 0);


    let discountRate = 0;

    if (subtotal >= 2000) {
        discountRate = 0.20;
    }
    else if (subtotal >= 1500) {
        discountRate = 0.15;
    }
    else if (subtotal >= 1000) {
        discountRate = 0.10;
    }

    let discount = subtotal * discountRate;


    let genreDiscount = 0;

    for (let i = 0; i < cart.length; i++) {

        switch (cart[i].book.genre) {

            case "Fiction":
                genreDiscount += cart[i].total * 0.05;
                break;

            case "Fantasy":
                genreDiscount += cart[i].total * 0.05;
                break;

            case "Romance":
                genreDiscount += cart[i].total * 0.10;
                break;

            case "Mystery":
                genreDiscount += cart[i].total * 0.08;
                break;

            default:
                genreDiscount += 0;
        }
    }


    let amountAfterDiscount = subtotal - discount - genreDiscount;

    let gst = amountAfterDiscount * 0.18;

    let shipping = amountAfterDiscount >= 1000 ? 0 : 50;

    let finalAmount = amountAfterDiscount + gst + shipping;


    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("genreDiscount").textContent =
        "₹" + genreDiscount.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("shipping").textContent =
        shipping === 0 ? "FREE" : "₹" + shipping.toFixed(2);

    document.getElementById("finalAmount").textContent =
        "₹" + finalAmount.toFixed(2);

}


// =====================================================
// MODULE 5: INVOICE GENERATION
// =====================================================

function saveOrder(invoiceNumber, billing) {

    let formData = new FormData();

    formData.append("invoiceNumber", invoiceNumber);
    formData.append("subtotal", billing.subtotal);
    formData.append("discount", billing.discount);
    formData.append("gst", billing.gst);
    formData.append("shipping", billing.shipping);
    formData.append("total", billing.total);
    formData.append("items", JSON.stringify(cart));

    fetch("saveorder.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.json())
    .then(data => {

        if (data.success) {
            console.log("Order saved successfully! Order ID:", data.orderId);

            cart = [];
            displayCart();
            resetBillSummary();
            loadBooks();   // refresh stock shown on screen
        } else {
            console.log(data.message);
            alert("Order could not be saved: " + data.message);
        }

    })
    .catch(error => {
        console.log("Order saving error:", error);
    });
}


function generateInvoice() {

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    if (loggedInUser === null) {
        alert("Please sign in to generate an invoice.");
        return;
    }

    let invoiceNumber = Math.floor(100000 + Math.random() * 900000);

    let today = new Date();
    let invoiceDate = today.toLocaleDateString();

    let deliveryDate = new Date();
    deliveryDate.setDate(today.getDate() + 5);

    let deliveryDateText = deliveryDate.toLocaleDateString();


    let subtotal = cart.reduce(function(sum, item) {
        return sum + item.total;
    }, 0);


    let discountRate = 0;

    if (subtotal >= 2000) {
        discountRate = 0.20;
    }
    else if (subtotal >= 1500) {
        discountRate = 0.15;
    }
    else if (subtotal >= 1000) {
        discountRate = 0.10;
    }

    let discount = subtotal * discountRate;


    let genreDiscount = 0;

    for (let i = 0; i < cart.length; i++) {

        switch (cart[i].book.genre) {

            case "Fiction":
                genreDiscount += cart[i].total * 0.05;
                break;

            case "Fantasy":
                genreDiscount += cart[i].total * 0.05;
                break;

            case "Romance":
                genreDiscount += cart[i].total * 0.10;
                break;

            case "Mystery":
                genreDiscount += cart[i].total * 0.08;
                break;

            default:
                genreDiscount += 0;
        }
    }


    // --------------------------------
    // COUPON
    // --------------------------------

    let couponDiscount = 0;

    let coupon = prompt("Enter coupon code (or leave blank):");

    if (coupon !== null && coupon.trim() !== "") {

        coupon = coupon.trim().toUpperCase();

        if (coupon === "LANTERN10") {
            couponDiscount = subtotal * 0.10;
            alert("Coupon applied! You received 10% off.");
        }
        else if (coupon === "BOOK20") {
            couponDiscount = subtotal * 0.20;
            alert("Coupon applied! You received 20% off.");
        }
        else {
            alert("Invalid coupon code.");
        }
    }


    let amountAfterDiscount =
        subtotal - discount - genreDiscount - couponDiscount;

    let gst = amountAfterDiscount * 0.18;

    let shipping = amountAfterDiscount >= 1000 ? 0 : 50;

    let finalAmount = amountAfterDiscount + gst + shipping;

    let totalDiscount = discount + genreDiscount + couponDiscount;


    // --------------------------------
    // OPEN INVOICE WINDOW FIRST
    // --------------------------------

    let invoiceWindow = window.open("", "_blank");

    if (!invoiceWindow) {
        alert("Please allow popups for this site to view your invoice.");
        return;
    }


    // --------------------------------
    // SAVE ORDER TO MYSQL (uses signed-in user's session)
    // --------------------------------

    let billing = {
        subtotal: subtotal,
        discount: totalDiscount,
        gst: gst,
        shipping: shipping,
        total: finalAmount
    };

    // Build the invoice rows now, because the cart is cleared after saving
    let itemRows = cart.map(item => `
        <tr>
            <td>${item.book.title}</td>
            <td>${item.quantity}</td>
            <td>₹${item.book.price.toFixed(2)}</td>
            <td>₹${item.total.toFixed(2)}</td>
        </tr>
    `).join("");

    saveOrder(invoiceNumber, billing);


    // --------------------------------
    // PRINTABLE INVOICE
    // --------------------------------

    invoiceWindow.document.write(`
        <html>
        <head>
            <title>Invoice ${invoiceNumber}</title>

            <style>
                body {
                    font-family: Georgia, serif;
                    padding: 40px;
                }

                h1 {
                    text-align: center;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 20px;
                }

                th, td {
                    border: 1px solid #999;
                    padding: 10px;
                    text-align: left;
                }

                .total {
                    font-weight: bold;
                }
            </style>
        </head>

        <body>

            <h1>The Lantern Library</h1>

            <h2>Invoice</h2>

            <p><strong>Invoice Number:</strong> ${invoiceNumber}</p>
            <p><strong>Billed To:</strong> ${loggedInUser.name} (${loggedInUser.email})</p>
            <p><strong>Invoice Date:</strong> ${invoiceDate}</p>
            <p><strong>Expected Delivery:</strong> ${deliveryDateText}</p>

            <table>

                <tr>
                    <th>Book</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Total</th>
                </tr>

                ${itemRows}

            </table>

            <br>

            <p><strong>Subtotal:</strong> ₹${subtotal.toFixed(2)}</p>
            <p><strong>Discount:</strong> ₹${totalDiscount.toFixed(2)}</p>
            <p><strong>GST:</strong> ₹${gst.toFixed(2)}</p>
            <p><strong>Shipping:</strong> ${shipping === 0 ? "FREE" : "₹" + shipping.toFixed(2)}</p>

            <p class="total">Final Amount: ₹${finalAmount.toFixed(2)}</p>

            <br>

            <p>Thank you for shopping at The Lantern Library! 🏮</p>

            <script>
                window.print();
            <\/script>

        </body>
        </html>
    `);

    invoiceWindow.document.close();
}