const loguser = JSON.parse(sessionStorage.getItem("loguser"));

let allinfo=document.getElementById("allinfo");
allinfo.innerHTML=`
        <div id="profile">
            <img id="profilephoto" src=${loguser.image} alt="Arif Mahmud">
            <label id="profilename">${loguser.name}</label>
            <label id="profiletype">Gymmer</label>
        </div>

        <div id="infowrap">

            <span class="sectiontitle">ACCOUNT</span>
            <div class="infogrid">
                <div class="infobox">
                    <span class="infolabel">Name</span>
                    <span class="infovalue">${loguser.name}</span>
                </div>
                <div class="infobox">
                    <span class="infolabel">User ID</span>
                    <span class="infovalue">${loguser.userId}</span>
                </div>
                <div class="infobox">
                    <span class="infolabel">Email</span>
                    <span class="infovalue">${loguser.email}</span>
                </div>
                <div class="infobox">
                    <span class="infolabel">Phone</span>
                    <span class="infovalue">${loguser.phone}</span>
                </div>
            </div>

            <span class="sectiontitle">PERSONAL</span>
            <div class="infogrid">
                <div class="infobox">
                    <span class="infolabel">Age</span>
                    <span class="infovalue">${loguser.age}</span>
                </div>
                <div class="infobox">
                    <span class="infolabel">Height</span>
                    <span class="infovalue">${loguser.height}</span>
                </div>
            </div>

            <span class="sectiontitle">GYM</span>
            <div class="infogrid">
                <div class="infobox">
                    <span class="infolabel">Current gym</span>
                    <span class="infovalue">${loguser.currentGym}</span>
                </div>
                <div class="infobox">
                    <span class="infolabel">Gym ID</span>
                    <span class="infovalue">${loguser.gymId}</span>
                </div>
                <div class="infobox wide">
                    <span class="infolabel">Date joined</span>
                    <span class="infovalue">${loguser.dateJoined}</span>
                </div>
            </div>

            <span class="sectiontitle">PAYMENT</span>
            <div class="infogrid">
                <div class="infobox">
                    <span class="infolabel">Gym fee</span>
                    <span class="infovalue">${loguser.Fee}</span>
                </div>
                <div class="infobox">
                    <span class="infolabel">Due amount</span>
                    <span class="infovalue">${loguser.Due}</span>
                </div>
            </div>

            <div id="updatewrap">
                <button type="button" id="btnUpdate">Update info</button>
            </div>

        </div>`;
   let btnUpdate=document.getElementById("btnUpdate");

btnUpdate.addEventListener("click",function(){

  location.href="Gymmer-Update.html"

})