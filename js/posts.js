//console.log("연결됨");
async function loadPosts() {
    const response = await fetch("/data/posts.json");
    const posts = await response.json();
    //console.log(posts);
    const list = document.querySelector("#post-list");

    for(const post of posts) {
        const article = document.createElement("article");
        const title = document.createElement("h2");
        const time = document.createElement("time");
        const summary = document.createElement("p");

        title.textContent=post.title;
        article.append(title);

        time.textContent=post.date;
        article.append(time);

        summary.textContent=post.summary;
        article.append(summary);

        list.append(article);
    }
}

loadPosts();