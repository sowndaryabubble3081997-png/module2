function validate(){// we doing validation using this function


const errormsg=document.getElementById("error");// to dispplay error msg we selected error using id

const userid=document.getElementById("userid");// to user to perform signup process we used to select the html element by using dom id - user id


   const name=document.getElementById('name').value.trim();// it is used to get the input from the user 
   const number=document.getElementById('number').value.trim();
   const city=document.getElementById('city').value.trim();
    const email=document.getElementById('email').value.trim();
    const password=document.getElementById('password').value.trim();
    const cpassword=document.getElementById('confirmpassword').value.trim();
// this condition is for form validation
    if(name.length<3){
        errormsg.innerText="name must be atleast 4 characters";
        return;
    }

    if(number.length<10){
        errormsg.innerText="number must be 10 digits";
        return;
    }
    if(!email.includes('@')||!email.includes(".")){
        errormsg.innerText="email is not valid";
        return;
    }

    if(password.length<8){
        errormsg.innerText="password is too short";
        return;
    }
    if(cpassword.length<8){
        errormsg.innerText="password doesnot match";
        return;
        if(city.length<10){
            errormsg.innerText="city";
            return;
        }
    }
        return true;
// success msg
    errormsg.innerText="";
    alert("Entered data correct! Submitted");
}

// by clicking signup form button the signup operation will perform by using addeventlistner 

    document.getElementById('signupform').addEventListener("submit", async function(e) {
        e.preventDefault();
       // validation is not ok
        if(!validate()){
            return;
        }
        // if validation is ok user giving input can be stored like object
        const name=document.getElementById('name').value;
        const userdata={                         //objects can be stored in userdata
            Id:userid.value,
            Name:name.value,
            Number:number.value,
            Email:email.value,
            Password:password.value,
            Confirmpassword:confirmpassword.value,
            City:city.value
        };

console.log(userdata);
//userdata can be stored in api using fetch and using post 
    try {
        const response = await fetch('https://69631e082d146d9f58d2b96b.mockapi.io/signupform/signupform', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userdata)// convert object into json using stringfy method
        });
    console.log(userdata);
    
    const result= await response.json();// converted json can be stored in 1 varaible 
    console.log(result);
    
    if(response.ok){
        alert("sign in successfully");
        window.location.href="signin.html";
    }
    else{
        console.error("signup failed",result.message);
        alert("signup failed.");

    }
    
    
    
    } catch(error){
        console.error("error ",error);
    }
    
})


