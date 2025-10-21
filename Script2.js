const searchButton = document.getElementById('search-button');
const interestInput = document.getElementById('interest-input');
const outputContainer = document.getElementById('output-container');

searchButton.addEventListener('click', function() {
    // Get the text the user typed into the input box.
    const my_input = interestInput.value;

    // Create message to display.
    const message = `Thank you for providing your input: ${my_input}`;
    
    // Create a new (paragraph) element in memory.
    const messageParagraph = document.createElement('p');

    // Put message text inside new paragraph.
    messageParagraph.textContent = message;

    // Put the new paragraph onto the page, inside output container.
    outputContainer.appendChild(messageParagraph);
});