async function loadPosts() {
  const res = await fetch("/api/posts");
  const posts = await res.json();
  const feed = document.getElementById("feed");
  feed.innerHTML = "";

  posts.forEach(post => {
    const div = document.createElement("div");
    div.className = "post";
    div.innerHTML = `<h3>${post.title}</h3>
                     <p>${post.content}</p>
                     <small>${post.date}</small>`;
    feed.appendChild(div);
  });
}

async function addPost() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  if (!title || !content) return alert("Please enter title and content");

  await fetch("/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content })
  });

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
  loadPosts();
}

loadPosts();
