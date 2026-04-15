// Load the date library (already in package.json, just need to require it)
require('datejs');

// Create the function that accepts any number of arrays
function combineUsers(...args) {
    
    // Create an empty object to store our results
    let combinedObject = {
        users: []
    };
    
    // Loop through each array that was passed in
    for (let i = 0; i < args.length; i++) {
        // Get the current array
        let currentArray = args[i];
        
        // Add each username from currentArray into combinedObject.users
        for (let j = 0; j < currentArray.length; j++) {
            combinedObject.users.push(currentArray[j]);
        }
    }
    
    // Get today's date and format it as M/d/yyyy
    let today = Date.today();
    combinedObject.merge_date = today.toString('M/d/yyyy');
    
    // Return the finished object
    return combinedObject;
}

// ============== SIMPLE TEST ==============

// Company A users
let companyA = ['alice', 'bob', 'charlie'];

// Company B users  
let companyB = ['diana', 'eve'];

// Call the function with both arrays
let result = combineUsers(companyA, companyB);

// See what we got
console.log(result);
// Output: { users: ['alice', 'bob', 'charlie', 'diana', 'eve'], merge_date: '4/15/2026' }