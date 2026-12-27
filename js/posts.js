//console.log("연결됨");

function renderPosts(posts, list, headingTag, showbody) {
    list.replaceChildren();
    for(const post of posts) {
        const article = document.createElement("article");
        const title = document.createElement(headingTag);
        const time = document.createElement("time");
        const summary = document.createElement("p");
        const tags = document.createElement("div");
        const body = document.createElement("p");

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
        
        if(showbody) {
            body.textContent=post.body;
            article.append(body);
        }

        list.append(article);
    }
}

async function loadPosts() {
    const response = await fetch("/data/posts.json");
    const posts = await response.json();
    const postList = document.querySelector("#post-list");
    const recentPost = document.querySelector("#recent-posts");

    posts.sort((a,b) => b.date.localeCompare(a.date));
    if(recentPost) {
        renderPosts(posts.slice(0,3), recentPost, "h3", false); 
    } 

    if(postList) {
        renderPosts(posts, postList, "h2", true); 
        const buttons = document.querySelectorAll("#tag-filter button");
        for(const button of buttons) {
            button.addEventListener("click", ()=>{
                for(const other of buttons) {
                    other.classList.remove("active");
                }
                button.classList.add("active");
                const tag = button.dataset.tag;

                if (tag === "전체" ) {
                    renderPosts(posts, postList, "h2", true); 
                } else {
                    const filtered = posts.filter((post) => post.tags.includes(tag));
                    renderPosts(filtered, postList, "h2", true); 
                }
            });
        }
    }
}

loadPosts();