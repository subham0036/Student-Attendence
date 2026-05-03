const dateHolder = document.getElementById("today-date");
if (dateHolder) {
  const now = new Date();
  dateHolder.textContent = now.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
