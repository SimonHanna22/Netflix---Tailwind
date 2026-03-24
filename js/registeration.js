let fnamee= document.querySelector("#fname")
let lnamee= document.querySelector("#lname")
let useremail= document.querySelector("#email")
let userpass= document.querySelector("#password")

let reg_btn=document.querySelector("#reg-btnn")

reg_btn.addEventListener("click" , function(e){
    e.preventDefault()
    if(fnamee.value === "" || lnamee.value === "" || useremail.value === "" || userpass.value === "" ){
        alert("Please , Fill Data :) ")
    }
    else{
        localStorage.setItem("fname",fnamee.value)
        localStorage.setItem("lname",lnamee.value)
        localStorage.setItem("useremail",useremail.value)
        localStorage.setItem("userpass",userpass.value)

        setTimeout(()=>{
            window.location="Login.html"
        },1000)
    }
})