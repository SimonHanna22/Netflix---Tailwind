let useremail= document.querySelector("#email")
let userpass= document.querySelector("#password")

let login_btn=document.querySelector("#login-btn")

let getemail=localStorage.getItem("useremail")
let getpass=localStorage.getItem("userpass")

login_btn.addEventListener("click" , function(e){
    e.preventDefault()
    if(useremail.value === "" || userpass.value === ""){
        alert("Please , Fill Data :) ")
    }
    else{
        if(getemail && getemail.trim() === useremail.value && getpass && getpass.trim() === userpass.value ){
            setTimeout ( () => {
                window.location = "index.html"
            } , 1000)
        }
        else{
            alert("User Email or User Password is WRONG :( ")
        }
    }
})