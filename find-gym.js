let gyms; 




let gymlist=document.getElementById("gymlist");
async function getGyms() {
  let response = await fetch("gmr_getGyms.php");  
  gyms = await response.json();
  loadGyms();
  
}
getGyms();




function loadGyms(){

    for(gym of gyms){

        gymlist.innerHTML+=`  <div class="gymcard">
                 <img class="gymphoto" src=${gym.image1} alt="Photo">
                <div class="gyminfo">
                    <span class="gymdist">${gym.location}</span>
                    <span class="gymname">${gym.name}</span>
                    <span class="gymfeat">${gym.facilities}</span>
                    <span class="gymprice">${gym.fee} taka/ month</span>
                    <span class="gymid"><label>ID:</label><span class="gymidvalue">${gym.id}</span></span>
                </div>
                <div class="gymbtns">
                    <button class="btnRequest">Request</button>
                    <button class="btnView">View</button>
                </div>
            </div>`;

    }
}


let image,place,names,types,price,gymid;

gymlist.addEventListener("click", async function (event) {
  const btn = event.target;
  const card = btn.parentElement.parentElement;   

  if (btn.className === "btnView") {
    const image1 = card.getElementsByClassName("gymphoto")[0].src;
    const place  = card.getElementsByClassName("gymdist")[0].innerText;
    const names  = card.getElementsByClassName("gymname")[0].innerText;
    const types  = card.getElementsByClassName("gymfeat")[0].innerText;
    const price  = card.getElementsByClassName("gymprice")[0].innerText;
    const gymid  = card.getElementsByClassName("gymidvalue")[0].innerText;

    const gym = { id: gymid, names: names, place: place, price: price, types: types, image1: image1 };
    localStorage.setItem("selectedGym", JSON.stringify(gym));
    location.href = "view-gyms.html";
  }

  if (btn.className === "btnRequest") {
    const gymid = card.getElementsByClassName("gymidvalue")[0].innerText;

    let formData = new FormData();
    formData.append("action", "insert");
    formData.append("gymId", gymid);

    let response = await fetch("JoinGymReqs.php", {
      method: "POST",
      body: formData
    });

    alert(await response.text());
  }
});;


    


