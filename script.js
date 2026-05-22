var MainImg = document.getElementById("main-img");
var smallimg = document.getElementsByClassName("small-img");

smallimg[0].onclick = function () {
    MainImg.src = smallimg[0].src;
}

smallimg[1].onclick = function () {
    MainImg.src = smallimg[1].src;
}

smallimg[2].onclick = function () {
    MainImg.src = smallimg[2].src;
}

function addToCart(name, price, image){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price,
        image: image,
        quantity: 1
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart!");

}