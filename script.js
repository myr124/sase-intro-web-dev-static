// Random background color changer
const colors = ['#ffadad', '#ffd6a5', '#caffbf', '#9bf6ff', '#bdb2ff'];
document.getElementById('colorBtn').addEventListener('click', () => {
  document.body.style.backgroundColor = colors[1];
});

// Simple click counter
let count = 0;
document.getElementById('addOne').addEventListener('click', () => {
  count++;
  document.getElementById('count').textContent = count;
});
