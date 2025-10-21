const searchButton = document.getElementById('search-button');
const interestInput = document.getElementById('interest-input');
const resultsContainer = document.getElementById('results-container');

// Listen for a click on the search button.
searchButton.addEventListener('click', function() {
    
    const rawInput = interestInput.value.trim();

    // Validation 1: Check if the input is completely empty.
    if (rawInput === '') {
        alert('Please enter your interests before searching.');
        return; // Stop the function.
    }

    // ==========================================================
    // NEW VALIDATION LOGIC
    // Validation 2: Check if the input has spaces BUT no commas.
    // This suggests the user tried to enter a list but used the wrong separator.
    // ==========================================================
    if (rawInput.includes(' ') && !rawInput.includes(',')) {
        alert('It looks like you entered multiple interests. Please separate them with a comma.');
        return; // Stop the function.
    }

    // Clear any old results from the page.
    resultsContainer.innerHTML = '';

    // .split(',') breaks the text into a list (an array) of interests.
    const interestsArray = rawInput.split(',');

    // Create an <h2> heading for our list title.
    const listHeader = document.createElement('h2');
    listHeader.textContent = 'Your Interests';
    resultsContainer.appendChild(listHeader); // Add the heading to the page.

    // Create a <ul> element for the bulleted list.
    const interestList = document.createElement('ul');

    // Loop through each item in the interests array.
    interestsArray.forEach(function(interest) {
        // For each interest, create a new <li> (list item).
        const listItem = document.createElement('li');
        // Use .trim() to clean up spaces around each item.
        listItem.textContent = interest.trim();
        // Add the list item to our <ul> list.
        interestList.appendChild(listItem);
    });

    // Add the completed list to the page.
    resultsContainer.appendChild(interestList);

    // Create a new <button> element for clearing.
    const clearButton = document.createElement('button');
    clearButton.textContent = 'Clear'; // Set the button's text.
    resultsContainer.appendChild(clearButton); // Add the button to the page.

    // Add a NEW event listener just for this clear button.
    clearButton.addEventListener('click', function() {
        interestInput.value = ''; // Clear the text in the input box.
        resultsContainer.innerHTML = ''; // Clear the results (the list and the button itself).
    });
});