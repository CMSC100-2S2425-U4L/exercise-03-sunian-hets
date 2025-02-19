function checkPassword(first, second) {
    //conditions:
        //match
        //at least 8
        //at least 1 num. 1 uppercase, 1 lowercase

    //get length
    const first_len = first.length;
    const second_len = second.length;

    //if length not same return false
    if(first_len != second_len)
        return false;

    //flag checks for the conditions as false
    let uppercaseCheck = false;
    let lowercaseCheck = false;
    let numberCheck = false;

    let count = 0;

    //iterate thru password string
    for(let i = 0; i < first_len; i++){
        if(first[i] == second [i]){ //if char is same increment count
            count++;
        }

        let check = first[i];   //set a check for each char per iteration
        if(check >= 'A' && check <= 'Z'){   //checks for uppercase letter
            uppercaseCheck = true;
        } 

        if(check >= 'a' && check <= 'z'){   //checks for lowercase letter
            lowercaseCheck = true;
        }
        
        if (check >= '0' && check <= '9'){  //checks for numbers
            numberCheck = true;
        }

    }

    //if all conditions are met, return true
    if(count == first_len && count >= 8 && uppercaseCheck && lowercaseCheck && numberCheck){
        return true;
    }

    return false;
}

function reversePassword(password){
    let len = password.length;

    let reversed = "";

    //iterate through string starting at the last char
    for(let i = len; i > 0; i--){
        reversed += password[i-1];  //append to 'reversed' 
    }

    return reversed;
}

function storePassword(name, first, second){
    let newPassword;

    //if password is valid, reverse the first password ad set it as the new password
    if(checkPassword(first, second)){
        newPassword = reversePassword(first);
    }

    //if not valid, the new password will be the first password
    else{
        newPassword = first;
    }

    //create an object containing the name and the new password
    const passPair = {
        name: name,
        password: newPassword
    }

    //return the object 'passPair'
    return passPair;
}

//console.log(reversePassword("123abc")); //for troubleshooting only

console.log(storePassword("John", "Pass1234", "Pass1234")); // returns {name: "John", newpassword:"4321ssaP"}
console.log(storePassword("John", "Pass123", "Pass12345")); // returns {name: "John", newpassword:"Pass123"}