const notifications = [
  { tag: "Payment", text: "Your monthly fee of 3,500 taka was received", time: "2 hours ago" },
  { tag: "Session", text: "Coach Salma added a session on Monday at 6:00 PM", time: "Yesterday" },
  { tag: "Gym", text: "Iron Pulse Fitness is closed this Friday for maintenance", time: "Yesterday" },
  { tag: "Message", text: "Coach Farid sent you a message", time: "2 days ago" },
  { tag: "Payment", text: "Reminder: your next fee is due in 5 days", time: "2 days ago" },
  { tag: "Session", text: "You completed your chest and triceps session", time: "3 days ago" },
  { tag: "Gym", text: "New yoga class added on Saturday mornings", time: "3 days ago" },
  { tag: "Session", text: "Your routine for this week was updated", time: "4 days ago" },
  { tag: "Message", text: "Coach Salma sent you a message", time: "4 days ago" },
  { tag: "Gym", text: "The sauna is open again after repairs", time: "5 days ago" },
  { tag: "Payment", text: "Your payment of 3,500 taka was successful", time: "5 days ago" },
  { tag: "Session", text: "Back and biceps session is scheduled for Wednesday", time: "6 days ago" },
  { tag: "Gym", text: "Weekend opening hours changed to 7:00 AM", time: "6 days ago" },
  { tag: "Message", text: "Coach Farid shared a new diet tip", time: "1 week ago" },
  { tag: "Session", text: "You completed your legs session", time: "1 week ago" },
  { tag: "Payment", text: "Your due amount has been cleared", time: "1 week ago" },
  { tag: "Gym", text: "A new locker room is now available", time: "8 days ago" },
  { tag: "Session", text: "Coach Salma rescheduled Friday's session", time: "9 days ago" },
  { tag: "Message", text: "Welcome message from Iron Pulse Fitness", time: "2 weeks ago" },
  { tag: "Gym", text: "Welcome to FitConnect, your profile is live", time: "2 weeks ago" }
];

const notifylist = document.getElementById("notifylist");

for (const item of notifications) {
  notifylist.innerHTML += `
    <div class="notify">
      <span class="notifytag">${item.tag}</span>
      <div class="notifybody">
        <span class="notifytext">${item.text}</span>
        <span class="notifytime">${item.time}</span>
      </div>
    </div>`;
}