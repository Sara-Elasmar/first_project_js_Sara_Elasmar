// ### First Project JavaScript:

// ## 2 - Project Objective:
// - Create a JavaScript program that simulates logging into a bank account using only the console to interact with the user.

// ## 3 - Instructions:
// - Account Creation and Management:
//     + Allow the user, via prompts, to choose between signing up, logging in, or changing the password.
//     + If the user only writes "exit," they exit the current process, and the choice question is asked again.


        // let profile = {
        //     finalName: [],
        //     finalEmail: [],
        //     finalAge: [],
        //     finalePassword: []
        // }
        
alert("welcome in!")

while (true) {
    
let choosing = prompt("choose one: signing up, logging in, changing the password or would you like to exit?")
console.log(choosing); 

    if (choosing.toLowerCase() == "exit") {
        prompt("choose one: signing up, logging in, changing the password or would you like to exit?")
    }else if (choosing.toLowerCase() == "signing up") {
        alert("welcome to the sign up!")
        
        while (true) {

        let theName = []
        console.log(theName);
            
        let nom = prompt("enter your full name")
    
        if (nom == ``) {
        alert("you must enter your name")
        }else if (nom == ` `) {
        alert("name shouldnt have any trailing spaces")
        }else if (nom != nom.charAt(0).toUpperCase()) {
            alert("first character must be uppercased")
        }else if (nom != nom.slice(1).toLowerCase()) {
            alert("the character after the first must be lowercased")
        }else if (nom.length < 5 && !nom.includes(` `)) {
            alert("the name should have at least 5 characters")
        }else if (nom.match(/\d/g) || /^[a-zA-Z0-9][a-zA-Z0-9]$/i.test(nom)) {
            alert("name must not have special characters or numbers")
            break
        }

        console.log(nom)
        theName.push(nom)

        }

        let theEmail = []
        console.log(theEmail);

        while (true) {
           
        let email = prompt("enter your email")

        if (email == ``) {
        alert("you must enter your email")
        }else if (email == ` `) {
        alert("email shouldnt have any trailing spaces")
        }else if (email != email.slice(0).toLowerCase()) {
            alert("email must be all lowercased")
        }else if (email.length < 10 && !email.includes(` `)) {
            alert("email should have at least 10 characters")
        }else if (/^[a-zA-Z0-9][a-zA-Z0-9]$/i.test(email) && !email.includes("@")){
            alert("email must have only one special character" )
        }else if (email.includes(" ")){
            alert("email must have any spaces in the middle" )
            break
        }

        console.log(email)
        theEmail.push(email)

        }

        let theAge = []
        console.log(theAge)

        while (true) {

            let age = prompt("enter your age")

            if (age == ``) {
        alert("you must enter your age")
        }else if (age == ` ` && age.includes(" ")) {
        alert("age shouldnt have any spaces")
        }else if ((!age.match(/\d/g))) {
            alert("you must only enter numbers")
        }else if (age > 0 || age.length > 3) {
            alert("valid age")
        }else {
            alert("unvalid input")
            break
        }

        console.log(age)
        theAge.push(age)

        }

        let pass = []
        console.log(pass);
        
        while (true) {
            
            let password = prompt("enter your password")

            if  (password == ``) {
        alert("you must enter your password")
        }else if (password == ` ` && password.includes(" ")) {
        alert("password shouldnt have any spaces")
        }else if (/^[a-zA-Z0-9][a-zA-Z0-9]$/i.test(password)) {
            alert("password must not have special characters")
        }else if (password.length < 8) {
            alert("password should have at least 8 characters")
            break
        }
        console.log(password)
        pass.push(password)

        let reEnter = prompt("enter your password again")

        if (reEnter != password) {
            alert("wrong password, youre blocked")
        }else {
            alert("correct password")
        }
        }


    }else if (choosing.toLowerCase() == "logging in") {
        alert("welcome to the log in!")

        while (true) {

            let checke = prompt("enter your email")
            if (checke == theEmail) {
                alert("welcome!")
            }else {
                alert("this email doesnt exist")
                break
            }

            let checkp = prompt("enter your password")
            if (checkp == pass) {
                alert("welcome!")
            }else {
                alert("this password doesnt exist")
                break
            }
            break
        }

        alert("your amout is 2000")

        while (true) {
            let offer = prompt("choose: Logout, Withdraw Money, Deposit Money, Take a Loan, Invest, History")
            console.log(offer);

             if (offer.toLowerCase() == "Logout") {
                prompt("choose: Logout, Withdraw Money, Deposit Money, Take a Loan, Invest, History")
             }else if (offer.toLowerCase() == "Withdraw Money") {
                alert("you can Withdraw Money")
                prompt("choose how much money")
             }

        }

    }else if (choosing.toLowerCase == "changing the password") {
        alert("welcome!")

        while (true) {
            
            let reEnterEm = prompt("please enter your email")

            if (reEnterEm == theEmail) {
                alert("correct email, you may chnage your password")
            }else {
                alert("wrong email")
            }
            break
        }
    }
}

//         * If the user c²hooses to sign up, here are the details they must enter:
//             ? Name (Full):
//             -// // Check for leading or trailing spaces.
//             -// // The first letter should be capitalized.
//             - After each space, the first letter should remain capitalized.
//             -// // Check that all other characters are in lowercase.
//             -// // Do not save the Name if it has less than 5 characters (excluding spaces).
//             -// // Do not save the Name if it contains numbers, "@", or similar special characters.

//             ? Email: 
//             -// // Check for leading or trailing spaces.
//             -// // Convert all letters to lowercase.
//             -// //Do not save the Email if it has spaces in the middle.
//             -// // Do not save the Email if it has fewer than 10 characters (excluding spaces).
//             -// // Do not save the Email if it does not contain exactly one "@" symbol.
//             - Ensure the email is unique.

//             ? Age:
//             -// //Check for leading, trailing, or middle spaces.
//             -// //Verify that only digits are entered.
//             -// // Do not save the Age if it has 0 characters, or if it has 3 characters or more.

//             ? Password:
//             -// // Check for leading or trailing spaces.
//             -// //Do not save the Password if it has spaces in the middle.
//             -// // Require at least one special character from the set: ["@", "#", "-", "+", "*", "/"].
//             -// // Require at least 7 characters to confirm the password.

//             ? Password_confirmed:
//             -// // The user must re-enter their exact password; otherwise, they are blocked.

//         ? If the user chooses to log in, here are the details they must enter:
//             ? Email:
//             -// // Check if the email exists in our Database.
            
//             ? Password:
//             -// // Check if the entered password is associated with the previously entered email.

//         ? If the user chooses to change the password:
//             -// //They must enter their existing Email in the Database.

//         * After the user logs in, display the amount they have in their bank (user's choice) and offer them services:
//             ? Logout:
//             -// //If the user chooses this option, they are logged out and offered the option, as at the beginning, to sign up, log in, or change the password.
            
//             # Withdraw Money:
//             - If the user chooses this option, they can withdraw an amount from their bank (not exceeding the available amount).
            
//             # Deposit Money:
//             - If the user chooses this option, they can deposit the desired amount (not exceeding 1000 dirhams).
            
//             # Take a Loan:
//             - If the user chooses this option, they can take a loan up to 20% of what they already have.
//             - They receive an additional 20%, but lose 10% with each login until reaching the amount of their loan.
            
//             # Invest:
//             - If the user chooses this option, they can invest any amount in the bank.
//             - Upon the next login, they will receive 20% of their investment each time until reaching 120% (earning 20% on each investment).
            
//             # History:
//             - Ability to view the entire transaction history.
// fjs.txt