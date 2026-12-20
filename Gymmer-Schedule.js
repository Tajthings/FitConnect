alert("on js")

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

async function loadSchedule() {
  let response = await fetch("Gymmer-Schedule.php");   
  let data = await response.json();

  showSessions(data.sessions);
  showTrainer(data.trainer);
}
loadSchedule();


function showSessions(sessions) {


  for (const d of days) {
    let html = "";

    for (const s of sessions) {
      if (s.Day == d) {
        html += `
          <div class="row">
            <span class="rowname">${s.SessionTime}</span>
            <span class="rowvalue">${s.Workout}</span>
          </div>`;
      }
    }

    if (html === "") {
      html = `
        <div class="row">
          <span class="rowname">Rest</span>
          <span class="rowvalue"></span>
        </div>`;
    }

    document.getElementById("day-" + d).innerHTML = html;
  }
}


function showTrainer(trainer) {
  let info = document.getElementById("trainerinfo");

  if (trainer) {
    info.innerText = "You are under trainer " + trainer.Name + " (ID " + trainer.ID + ")";
  }
  else {
    info.innerText = "No trainer yet.";
  }
}