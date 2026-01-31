var userInfo = [];
var allElem = document.querySelectorAll("input, a");
console.log(allElem);
var getLocalStorageData;

allElem[5].addEventListener("click", () => {
    userInfo.unshift({
        user_name: allElem[0].value,
        user_email: allElem[1].value,
        user_password: allElem[2].value,
        user_cPassword: allElem[3]
    })
    console.log(userInfo)
    localStorage.setItem("localDetails", JSON.stringify(userInfo));
    sessionStorage.setItem("sessionDetails", JSON.stringify(userInfo));
    alert("Account Created Successfull.")
})
getLocalStorageData = JSON.parse(localStorage.getItem("localDetails"));
console.log(getLocalStorageData);