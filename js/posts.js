//console.log("연결됨");
async function loadPosts() {
    const response = await fetch("/data/posts.json");
    const posts = await response.json();
    //console.log(posts);
    const list = document.querySelector("#post-list");

    posts.sort((a,b) => b.date.localeCompare(a.date));
    for(const post of posts) {
        const article = document.createElement("article");
        const title = document.createElement("h2");
        const time = document.createElement("time");
        const summary = document.createElement("p");
        const tags = document.createElement("div");

        title.textContent=post.title;
        article.append(title);

        time.textContent=post.date;
        article.append(time);

        summary.textContent=post.summary;
        article.append(summary);

        for(const tag of post.tags) {
            const tag_elem = document.createElement("span");
            tag_elem.textContent=tag;
            tag_elem.classList.add("tag");
            tags.append(tag_elem);
        }
        article.append(tags);

        list.append(article);
    }
}

loadPosts();