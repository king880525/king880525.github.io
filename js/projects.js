function renderProject(projects, list, headingTag) {
    list.replaceChildren();
    for(const project of projects) {
        const article = document.createElement("article");
        const title = document.createElement(headingTag);
        const summary = document.createElement("p");
        const techs = document.createElement("div");
        const link = document.createElement("a");

        title.textContent=project.title;
        article.append(title);

        summary.textContent=project.summary;
        article.append(summary);

        link.textContent="사이트 보기";
        link.href = project.link;
        article.append(link);

        for(const tech of project.techs) {
            const tech_elem = document.createElement("span");
            tech_elem.textContent=tech;
            tech_elem.classList.add("tag");
            techs.append(tech_elem);
        }
        article.append(techs);

        list.append(article);
    }
}

async function loadProject() {
    const response = await fetch("/data/projects.json");
    const projects = await response.json();
    const projectList = document.querySelector("#proj-list"); 

    if(projectList) {
        renderProject(projects, projectList, "h2"); 
    }
}

loadProject();