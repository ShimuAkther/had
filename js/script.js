let mobileNumber = document.getElementById("mobileNumber");
let pin = document.getElementById("pin");
let loginBtn = document.getElementById("loginBtn");
let errorLogin = document.getElementById("errorLogin");
let loginScreen = document.getElementById("loginScreen");
let dashboardScreen = document.getElementById("dashboardScreen");




loginBtn.addEventListener("click",()=>{
    if(mobileNumber.value !=="00000" || pin.value!="1234" ) {
        errorLogin.removeAttribute("hidden")
    } else{
        loginScreen.setAttribute("hidden", true)
        dashboardScreen.removeAttribute("hidden");
    }
});



