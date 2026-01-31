var allElemDisplay = document.querySelectorAll("p");
var buttons = document.querySelectorAll("button");

buttons[0].addEventListener("click", () => {
    var randomOtp = parseInt((Math.random() + 1) * 345216);
    var cnvToStr = randomOtp.toString();
    var a = cnvToStr.split("");
    for (let i = 0; i <= 5; i++) {
        allElemDisplay[i].innerText = a[i];
    }
});

var allInput = document.querySelectorAll("input");

for (let i = 0; i <= allInput.length - 2; i++) {
    allInput[i].addEventListener("input", () => {
        allInput[i + 1].focus();
    })
};

var k = document.querySelectorAll(".icon");

buttons[1].addEventListener("click", () => {
    if (allElemDisplay[0].innerText == allInput[0].value &&
        allElemDisplay[1].innerText == allInput[1].value &&
        allElemDisplay[2].innerText == allInput[2].value &&
        allElemDisplay[3].innerText == allInput[3].value &&
        allElemDisplay[4].innerText == allInput[4].value &&
        allElemDisplay[5].innerText == allInput[5].value
    ) {
        k[0].innerHTML=`<i class="fa fa-check" aria-hidden="true"></i>`;
        window.location.href = "./login.html";
    }
    else {
        window.location.reload();
    }
});

