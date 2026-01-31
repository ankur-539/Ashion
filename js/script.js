
function card() {
    
    var cards = document.getElementById("cards");
    var abc = document.querySelectorAll(".cl")
    console.log(abc);
    fetch("https://fakestoreapiserver.reactbd.org/api/products").then((d) => {
        return d.json();
    }).then((nd) => {
        console.log(nd);
        var getData = nd.data.map((e) => {
            return `
                <div class="col-md-3 p-3">
                    <div class="card ">
                        <img src="${e.image}"  >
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
        });
        cards.innerHTML = getData.join("")
        
        abc[0].addEventListener("click", () => {
            var getdata = nd.data.map((e) => {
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
            })
            cards.innerHTML = getdata.join("")
        });

        abc[1].addEventListener("click", () => {
            var getdata1 = nd.data.map((e) => {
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
            })
            cards.innerHTML = getdata1.join("")
        });

        abc[2].addEventListener("click", () => {
            var getdata2 = nd.data.map((e) => {
                if (e.category === "men") {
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
            })
            cards.innerHTML = getdata2.join("")
        });

        abc[3].addEventListener("click", () => {
            var getdata3 = nd.data.map((e) => {
                if (e.category === "kids") {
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
            })
            cards.innerHTML = getdata3.join("")
        });
    });

    
}
card();