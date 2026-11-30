const buyButtons = document.querySelectorAll(".button");

buyButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const product = button.dataset.product;

        alert("Thank you for choosing Russell! You selected: " + product + ". This is a demo purchase. Please contact us for more information.");
    });
});