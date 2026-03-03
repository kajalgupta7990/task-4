// Dark Mode
function toggleMode(){
    document.body.classList.toggle("dark");
}

// Typing Effect
let text="Web Developer | Frontend Designer";
let i=0;
function typeEffect(){
    if(document.getElementById("typing")){
        if(i<text.length){
            document.getElementById("typing").innerHTML+=text.charAt(i);
            i++;
            setTimeout(typeEffect,100);
        }
    }
}
typeEffect();

// Scroll
function scrollToSection(){
    document.getElementById("about").scrollIntoView();
}

// Counter
const counters=document.querySelectorAll('.counter');
counters.forEach(counter=>{
    counter.innerText='0';
    const updateCounter=()=>{
        const target=+counter.getAttribute('data-target');
        const c=+counter.innerText;
        const inc=target/100;
        if(c<target){
            counter.innerText=Math.ceil(c+inc);
            setTimeout(updateCounter,20);
        }else{
            counter.innerText=target;
        }
    };
    updateCounter();
});

// Contact Validation
function validateForm(){
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;

    if(name=="" || email==""){
        alert("Please fill all fields");
        return false;
    }

    alert("Message Sent Successfully!");
    return true;
}

// Signup
function signupUser(){
    let email=document.getElementById("signupEmail").value;
    let pass=document.getElementById("signupPass").value;

    localStorage.setItem("userEmail",email);
    localStorage.setItem("userPass",pass);

    alert("Signup Successful!");
    return false;
}

// Login
function loginUser(){
    let email=document.getElementById("loginEmail").value;
    let pass=document.getElementById("loginPass").value;

    let storedEmail=localStorage.getItem("userEmail");
    let storedPass=localStorage.getItem("userPass");

    if(email===storedEmail && pass===storedPass){
        alert("Login Successful!");
        window.location.href="index.html";
    }else{
        alert("Invalid Credentials");
    }

    return false;
}
function exploreNow(){
    document.getElementById("about").scrollIntoView({
        behavior:"smooth"
    });
}
function exploreNow(){
    document.getElementById("exploreModal").style.display="flex";
}

function closeExplore(){
    document.getElementById("exploreModal").style.display="none";
}

function goToProjects(){
    window.location.href="projects.html";
}
}
