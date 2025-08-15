
// form submit reloading the page

// step 1: set event handler
document.getElementById('button-login').addEventListener('click',function(event){
    // step 2: prevent (form submit reloading the page) defalut behaviour
    event.preventDefault();
    console.log('Login button clicked');
    // step 3: Get the phone number and the pin number
    const phoneNumber=document.getElementById('phone-number').value;
    const pinNumber=document.getElementById('pin-number').value;
    console.log(phoneNumber, pinNumber);
    // step 4: validate phone number and pin temporarily
    if(phoneNumber==1234 && pinNumber==123)
    {
        console.log('You are logged in');
        // step 5: Allow user to use the system
    }
    else console.log('Wrong credentials');
})