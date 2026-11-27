const newsSections = ["breakingNews","politicsNews","worldNews","entertainmentNews"];
const articleDialog = document.getElementById("articleDialog");
const articleContent = document.getElementById("articleContent");
const closeArticle = document.getElementById("closeArticle");

newsSections.forEach(sectionId => {
    const container = document.getElementById(sectionId);
    if (!container) return;
    const sectionStories = stories.filter(story => story.section === sectionId);
    sectionStories.forEach(story => {
        const card = document.createElement("article");
        card.className = "news-card";
        card.innerHTML = `
            <img src="${story.image}" alt="${story.title}" onerror="this.style.display='none'">
            <div class="news-card-content">
                <span class="news-category">${story.category}</span>
                <h3>${story.title}</h3>
                <p>${story.excerpt}</p>
                <button class="read-more" data-id="${story.id}">READ FULL STORY</button>
            </div>
        `;
        container.appendChild(card);
    });
});

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("read-more")) {
        const id = Number(e.target.getAttribute("data-id"));
        const story = stories.find(s => s.id === id);
        if (!story) return;
        articleContent.innerHTML = `
            <img src="${story.image}" alt="${story.title}" class="article-image" onerror="this.style.display='none'">
            <p class="article-category">${story.category}</p>
            <h2 class="article-title">${story.title}</h2>
            <p class="article-meta">By ${story.author} | ${story.date}</p>
            <div class="article-body">${story.body.map(p => `<p>${p}</p>`).join("")}</div>
        `;
        articleDialog.showModal();
        articleDialog.scrollTop = 0;
    }
});

closeArticle.addEventListener("click", () => articleDialog.close());
articleDialog.addEventListener("click", (e) => { if (e.target === articleDialog) articleDialog.close(); });