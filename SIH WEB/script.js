document.getElementById('play-now-btn').addEventListener('click', function() {
    window.location.href = 'https://namanyadav.itch.io/citizenconstitution';
});

document.getElementById('login-btn').addEventListener('click', function() {
    // Dummy login system, just alerts the username and password
    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;
    alert(`Username: ${username}, Password: ${password}`);
});

// Review system code
const reviewsContainer = document.getElementById('reviews-container');
const reviewInput = document.getElementById('review-input');
const nameInput = document.getElementById('name-input');
const submitReviewBtn = document.getElementById('submit-review-btn');

submitReviewBtn.addEventListener('click', () => {
    const reviewText = reviewInput.value;
    const authorName = nameInput.value;

    const reviewElement = document.createElement('blockquote');
    reviewElement.innerHTML = `
        <p>${reviewText}</p>
        <cite>${authorName}</cite>
    `;

    reviewsContainer.appendChild(reviewElement);

    reviewInput.value = '';
    nameInput.value = '-';
});