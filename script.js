const apiKey = "cd9476f5317143eb9def4d455c2f3ed7"; 
const newsContainer = document.getElementById("newsContainer");
const searchInput = document.getElementById("searchInput");

// Fetch top headlines by default
window.onload = () => {
  fetchNews("general");
};

async function fetchNews(category) {
  try {
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();

    displayNews(data.articles);
  } catch (error) {
    console.error("Error fetching news:", error);
  }
}

async function searchNews() {
  const query = searchInput.value;
  if (!query) return;

  try {
    const url = `https://newsapi.org/v2/everything?q=${query}&sortBy=publishedAt&apiKey=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();

    displayNews(data.articles);
  } catch (error) {
    console.error("Error searching news:", error);
  }
}

function displayNews(articles) {
  newsContainer.innerHTML = "";

  if (!articles || articles.length === 0) {
    newsContainer.innerHTML = "<p>No news found.</p>";
    return;
  }

  articles.forEach(article => {
    const card = document.createElement("div");
    card.classList.add("news-card");

    card.innerHTML = `
      <img src="${article.urlToImage || 'https://via.placeholder.com/300'}" alt="News Image">
      <div class="content">
        <h3>${article.title}</h3>
        <p>${article.description || "No description available."}</p>
        <a href="${article.url}" target="_blank">Read More</a>
      </div>
    `;

    newsContainer.appendChild(card);
  });
}