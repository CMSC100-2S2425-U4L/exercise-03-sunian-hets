function checkPassword(first, second) {
    //match
    //at least 8
    //at least 1 num. 1 uppercase, 1 lowercase

    const first_len = first.length;
    const second_len = second.length;

    if(first_len != second_len)
        return false;

    let uppercaseCheck = false;
    let lowercaseCheck = false;
    let numberCheck = false;

    let count = 0;

    for(let i = 0; i < first_len; i++){
        if(first[i] == second [i]){
            count++;
        }

        let check = first[i];
        if(check >= 'A' && check <= 'Z'){
            uppercaseCheck = true;
        } 
        
        if (check >= '0' && check <= '9'){
            lowercaseCheck = true;
        }

        if(check >= 'a' && check <= 'z'){
            numberCheck = true;
        }
    }

    if(count == first_len && count >= 8 && uppercaseCheck && lowercaseCheck && numberCheck){
        return true;
    }

    return false;
}

function reversePassword(password){
    let len = password.length;

    let reversed = "";

    for(let i = len; i > 0; i--){
        reversed += password[i-1];
    }

    return reversed;
  
}

function storePassword(name, first, second){
    let newPassword;

    if(checkPassword(first, second)){
        newPassword = reversePassword(first);
    }

    else{
        newPassword = first;
    }

    const passPair = {
        name: name,
        password: newPassword
    }

    return passPair;
}

console.log(reversePassword("123abc"));

console.log(storePassword("John", "Pass1234", "Pass1234")); // returns {name: "John", newpassword:"4321ssaP"}
console.log(storePassword("John", "Pass123", "Pass12345")); // returns {name: "John", newpassword:"Pass123"}