let gymmers = [];
const gymmerlist = document.getElementById("gymmerlist");

async function loadGymmers() {
  let response = await fetch("T-Gymmers.php");  
  gymmers = await response.json();
  load();   
}
loadGymmers();


function load() {
  gymmerlist.innerHTML = "";  

  for (const g of gymmers) {

    let photo = g.image || "https://picsum.photos/seed/gymmer1/200/200";

    gymmerlist.innerHTML += `
      <div class="gymmercard" data-id="${g.ID}">
        <div class="gymmerhead">
          <img class="gymmerphoto" src="${photo}" alt="${g.Name}">
          <span class="gymmername">${g.Name}</span>
        </div>
        <div class="stats">
          <div class="stat">
            <span class="statlabel">Height</span>
            <span class="statvalue">${g.Height}</span>
          </div>
          <div class="stat">
            <span class="statlabel">Age</span>
            <span class="statvalue">${g.Age}</span>
          </div>
          <div class="stat">
            <span class="statlabel">Phone</span>
            <span class="statvalue">${g.Phone}</span>
          </div>
          <div class="stat">
            <span class="statlabel">ID</span>
            <span class="statvalue">${g.ID}</span>
          </div>
        </div>
        <div class="gymmerbtns">
          
        </div>
      </div>`;
  }
}