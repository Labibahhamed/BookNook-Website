
function showWelcome() {
    alert("Welcome to The Book Nook! Happy Reading! 📚");
}

function calculatePrice() {

    let bookName = document.getElementById("bookName").value.trim().toLowerCase();

    let quantity = Number(document.getElementById("quantity").value);

    let prices = {
        "harry potter": 1200,
        "the secret garden": 850,
        "little women": 950,
        "pride and prejudice": 900,
        "atomic habits": 1400,
        "computer science": 1100,
        "basic science": 950,
        "mathematics": 1000
    };

    let result = document.getElementById("result");

    if (prices[bookName] === undefined) {

        result.innerHTML = "Sorry! This book is not available.";

    } else if (quantity <= 0 || !Number.isInteger(quantity)) {

        result.innerHTML = "Please enter a valid quantity.";

    } else {

        let price = prices[bookName];

        let total = price * quantity;

        let discount = total * 0.10;

        let finalPrice = total - discount;

        result.innerHTML =
            "Book Name: " + bookName +
            "<br>Price per Book: Rs. " + price +
            "<br>Quantity: " + quantity +
            "<br>Original Total: Rs. " + total +
            "<br>Discount (10%): Rs. " + discount +
            "<br>Final Price: Rs. " + finalPrice;
    }
}

