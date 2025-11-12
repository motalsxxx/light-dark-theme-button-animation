const toggleContainer = document.getElementById('toggle-container');
const bgContainer = document.getElementById('background-container');

toggleContainer.addEventListener('click', () => {
    toggleContainer.classList.toggle('dark');
    bgContainer.classList.toggle('dark');
});