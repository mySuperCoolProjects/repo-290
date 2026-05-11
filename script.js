document.getElementById('btn-shelf').addEventListener('click', () => {
  document.getElementById('shelf').classList.add('shelf');
});

document.getElementById('btn-table').addEventListener('click', () => {
  document.getElementById('shelf').classList.remove('shelf');
});