// Code shared by every page.

// Keep the year in the footer up to date.
document.getElementById("year").textContent = new Date().getFullYear();

// Today's date in the header. Checked every minute so it changes at midnight.
function showDate() {
  const now = new Date();
  const element = document.querySelector("time.meta");
  element.dateTime = now.toLocaleDateString("en-CA"); // year-month-day
  element.textContent = now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
showDate();
setInterval(showDate, 60000);
