function validateSearchForm() {
  const input = document.getElementById('search').value.trim();
  if (!input) {
    alert("Please enter a search term.");
    return false;
  }
  return true;
}