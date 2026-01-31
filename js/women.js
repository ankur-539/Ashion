function card() {
    var cards = document.getElementById("cards");
    console.log(cards);
    fetch("https://fakestoreapiserver.reactbd.org/api/products").then((d) => {
        return d.json();
    }).then((nd) => {
        console.log(nd);
        var getData = nd.data.map((e) => {
            if (e.category === "women") {
            return `
                <div class="col-md-3 p-3">
                    <div class="card ">
                        <img src="${e.image}" alt="...">
                        <div class="card-body text-center">
                            <a href="#" class="fs-6 fw-bold text-black text-decoration-none">${e.brand}</a>
                            <p class="card-text">rating: ${e.rating}</p>
                            <p class="card-text">price: ${e.price}$</p>  
                        </div>
                        <div class=" icons position-absolute text-black d-none">
                        <i class="fa fa-eye p-3 border rounded-circle bg-white nnn" aria-hidden="true"></i>
                        <i class="fa fa-heart-o nav-link faa p-3 border rounded-circle bg-white nnn" aria-hidden="true"></i>
                        <i class="fa fa-shopping-bag nav-link faa p-3 border rounded-circle bg-white nnn" aria-hidden="true"></i>
                    </div>
                    </div>
                </div>
            `
            }
        });
        cards.innerHTML = getData.join("")

    });
}

card();        