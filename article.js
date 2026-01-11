 const articles = document.querySelectorAll(".article-card");

    articles.forEach(article => {
        article.addEventListener("click", () => {
            article.classList.toggle("active");
        });
    });