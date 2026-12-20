let user = null;
let posts = [];

const feed = document.getElementById("feed");
const postImage = document.getElementById("postImage");

async function loadUser() {
  let response = await fetch("getUser.php");
  user = await response.json();
}

async function loadPosts() {
  let response = await fetch("posts.php");  
  posts = await response.json();
  load();
}

async function startPage() {
  await loadUser();  
  document.getElementById("lblHome").innerText = "Sup " + user.Name + "!";
  await loadPosts();
}

startPage();


function load() {
  feed.innerHTML = "";   

  for (const post of posts) {

    let imageHtml = "";
    if (post.PostImage !== "") {
      imageHtml = `<img class="postimg" src="${post.PostImage}" alt="Post photo">`;
    }

    feed.innerHTML += `
      <div class="postcard">
        <div class="posthead">
          <div class="avatar">${post.UserName[0]}</div>
          <div class="postuser">
            <span class="postname">${post.UserName}</span>
            <span class="roletag">${post.UserRole}</span>
          </div>
        </div>
        <p class="posttext">${post.PostText}</p>
        ${imageHtml}
      </div>`;
  }
}


document.getElementById("btnPost").addEventListener("click", async function () {

  let text = document.getElementById("inp1").value.trim();
  let image = postImage.files[0];

  if (text === "" || !image) {
    alert("Write something and choose an image!");
    return;
  }

  let formData = new FormData();
  formData.append("username", user.Name);
  formData.append("usertype", user.Type);
  formData.append("usertext", text);
  formData.append("postimage", image);

  await fetch("posts.php", {
    method: "POST",
    body: formData
  });

  document.getElementById("inp1").value = "";
  postImage.value = "";

  await loadPosts();   
});