
const form = document.getElementById("postForm");
const list = document.getElementById("postsList");

let posts = JSON.parse(localStorage.getItem("posts") || "[]");

function showPosts() {
    if (!list) return;

    list.innerHTML = "";

    posts.forEach((post, index) => {
        list.innerHTML += `
        <div class="card">
            <h3>${post.title}</h3>
            <p><b>Người đăng:</b> ${post.author}</p>
            <p>${post.content}</p>
            ${post.image ? `<img src="${post.image}">` : ""}
        </div>`;
    });
}

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const author = document.getElementById("author").value;
        const title = document.getElementById("postTitle").value;
        const content = document.getElementById("postContent").value;

        const post = {
            author,
            title,
            content,
            image: ""
        };

        posts.push(post);

        localStorage.setItem("posts", JSON.stringify(posts));

        form.reset();
        showPosts();

        alert("Đăng bài thành công!");
    });
}

showPosts();
