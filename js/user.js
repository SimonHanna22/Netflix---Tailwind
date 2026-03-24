let div_reg = document.querySelector("#div-reg")
let userinfo = document.querySelector("#user_info")
let userr = document.querySelector("#user")

if(localStorage.getItem("useremail")){
    div_reg.remove()
    userinfo.style.display = "inline"
    userr.innerHTML=localStorage.getItem("fname")
}
let logOutBtn = document.querySelector("#logout")
logOutBtn.addEventListener("click", function (){
    localStorage.clear();
    setTimeout(() => {
        window.location = "login.html";
    } , 1500)
})


// let logOutBtn = document.querySelector("#logout");

// logOutBtn.addEventListener("click", function (){
//     localStorage.removeItem("useremail");
//     localStorage.removeItem("fname");

//     window.location = "index.html"; // يرجع للهوم
// });