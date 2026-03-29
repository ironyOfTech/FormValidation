const inputName = document.querySelector("#username");
const emailInput = document.querySelector("#user-email");
const passwordVal = document.querySelector("#password");
const confirmPass = document.querySelector("#confirm-password");
const nameError = document.querySelector("#name-error");
const name1Error = document.querySelector("#name1-error");
const name2Error = document.querySelector("#name2-error");
const name3Error = document.querySelector("#name3-error");
const vform = document.querySelector("#valid-form");
vform.addEventListener("submit" , (e) => {
   
    e.preventDefault();
    if(parseInt(inputName.value.length)>=8)
    {
    inputName.classList.add("input-name");
   
    }
    else{
     
         nameError.textContent = "invalid username";
         nameError.style.borderColor = "red";
         nameError.classList.add("error-message");
         inputName.classList.add("input-field");
      }
    if(emailInput.value!=="")
    {
     inputName.classList.add("input-name");
    }
    else{
         name1Error.textContent = "invalid email";
         name1Error.style.borderColor = "red";
         name1Error.classList.add("error-message");
         emailInput.classList.add("input-field");
    }
    
    
    if(passwordVal.value>=8)
    {
      passwordVal.classList.add("input-name");
    }
    else{
         name2Error.textContent = "invalid password";
         name2Error.style.borderColor = "red";
         name2Error.classList.add("error-message");
         passwordVal.classList.add("input-field");
    }
    
    
    if(confirmPass.value===passwordVal.value && confirmPass.value!=="")
    {
      confirmPass.classList.add("input-name");
    }
    else{
         name3Error.textContent = "password does not match";
         name3Error.style.borderColor = "red";
         name3Error.classList.add("error-message");
         confirmPass.classList.add("input-field");
    }
    
    

}) 
