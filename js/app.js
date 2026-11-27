
const APIurl = "https://jsonplaceholder.typicode.com/";
const errormessage = document.querySelector(".error");
async function loadPosts() {
    try {
        // All posts
        const getPosts = await fetch(
            APIurl + "posts"
        );
        const posts = await getPosts.json();

        // All users
        const getUsers = await fetch(
            APIurl + "users"
        );
        const users = await getUsers.json();

        // All Images
        const getPhotos = await fetch(
            APIurl + "photos"
        );
        const photos = await getPhotos.json();
        console.log(posts, users, photos);
        displayPosts(posts, users, photos);

    } catch (error) {
        console.error("Error:", error);
        errormessage.innerHTML = "Det har skjedd en feil, prøv igjen senere.";
    }
}


async function loadPost(id) {
    try {
        // Single post
        const getPost = await fetch(
            APIurl + `posts/${id}`
        );
        const post = await getPost.json();

        // All comments for this post
        const getComments = await fetch(
            APIurl + `posts/${id}/comments`
        );
        const comments = await getComments.json();

        // User/post author
        const getUser = await fetch(
            APIurl + `users/${post.userId}`
        );
        const user = await getUser.json();

        // Photo
        const getPhoto = await fetch(
            APIurl + `photos/${id}`
        );
        const photo = await getPhoto.json();

        displayPost(post, comments, user, photo);

    } catch (error) {
        console.error("Error:", error);
        errormessage.innerHTML = "Det har skjedd en feil, prøv igjen senere.";

    }
}

// Display all posts
function displayPosts(posts, users, photos) {
    const postsContainer = document.getElementById("posts");

    postsContainer.innerHTML = "";

    posts.forEach(post => {

        const user = users.find(user => user.id === post.userId);
        const photo = photos.find(photo => photo.id === post.id);
        const article = document.createElement("article");

        article.innerHTML = `
         <a class="read-more" href="./post.html?postid=${post.id}">
            <img class="radius-md" src="${photo.url}" alt=${photo.title}>
            <p class="bold">Skrevet av: ${user.name}</p>
            <h2>${post.title}</h2>
            <p>${post.body}</p>
                Les mer
            </a>
        `;
        postsContainer.appendChild(article);
    });
}


// Display single post and comments
function displayPost(post, comments, user, photo) {
    const postContainer = document.getElementById("post");

    postContainer.innerHTML = `
        <article>
            <h1>${post.title}</h1>
            <img src="${photo.url}" alt="${photo.title}"/>
            <p>${post.body}</p>
            <strong>Skrevet av: ${user.name}</strong>
            <p>Email: ${user.email}</p>
        </article>

        <section>
            <h3>Kommentarer (${comments.length})</h3>
            ${comments.map(comment => `
                <article>
                    <h4>${comment.name}</h4>
                    <p>${comment.body}</p>
                    <small>${comment.email}</small>
                </article>
            `).join("")}
        </section>
    `;
}

const params = new URLSearchParams(window.location.search);
const postId = params.get("postid");

if (postId) {
    loadPost(postId);
} else {
    loadPosts();
}
