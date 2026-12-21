let jobs = [];

const joblist = document.getElementById("joblist");

async function getJobs() {
  let response = await fetch("trainer-job.php");   
  jobs = await response.json();
  loadJobs();   
}
getJobs();


function loadJobs() {
  joblist.innerHTML = "";   

  for (const job of jobs) {

    let openingText = job.Openings + " openings";
    if (job.Openings == 1) {
      openingText = "1 opening";
    }

    let photo = job.Image || "https://picsum.photos/seed/job1/600/400";

    joblist.innerHTML += `
      <div class="jobcard">
        <img class="jobphoto" src="${photo}" alt="${job.Name}">
        <div class="jobinfo">
          <span class="jobplace">${job.Location}</span>
          <span class="jobgym">${job.Name}</span>
          <span class="jobrole">${job.Role} · ${openingText}</span>
          <span class="jobsalary">৳ ${job.Salary} / month</span>
          <span class="jobid">ID<span class="jobidvalue">${job.mid}</span></span>
        </div>
        <div class="jobbtns">
          <button class="btnApply">Apply</button>
          <button class="btnView">View</button>
        </div>
      </div>`;
  }
}


joblist.addEventListener("click", async function (event) {
  const btn = event.target;
  const card = btn.parentElement.parentElement;

  if (btn.className === "btnApply") {
    const mid = card.getElementsByClassName("jobidvalue")[0].innerText;

    let formData = new FormData();
    formData.append("action", "insert");
    formData.append("mid", mid);

    let response = await fetch("trainer-job.php", {
      method: "POST",
      body: formData
    });

    alert((await response.text()).trim());
  }
});