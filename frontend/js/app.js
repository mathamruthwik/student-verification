
const API = "http://localhost:5000/api";

async function register(){
    await fetch(API+"/auth/register",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
            name:document.getElementById("name").value,
            email:document.getElementById("email").value,
            password:document.getElementById("password").value
        })
    });
    alert("Registered");
}

async function login(){
    const res = await fetch(API+"/auth/login",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
            email:document.getElementById("email").value,
            password:document.getElementById("password").value
        })
    });
    const data = await res.json();
    localStorage.setItem("token",data.token);
    alert("Logged in");
}
