const today = new Date();
const displayTime = document.querySelector(".display-time");
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const monthName = months[today.getMonth()];
const dayOfWeek = days[today.getDay()];
const dayOfMonth = today.getDate();

displayTime.innerHTML = `<h3>${monthName} ${dayOfMonth}, ${dayOfWeek}</h3>`;

(() => {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const daysGrid = document.getElementById("days-grid");
  const monthYearLabel = document.getElementById("month-year");
  const prevMonthBtn = document.getElementById("prev-month");
  const nextMonthBtn = document.getElementById("next-month");

  let currentDate = new Date(); // today
  let displayedMonth = currentDate.getMonth();
  let displayedYear = currentDate.getFullYear();

  function renderCalendar(month, year) {
    daysGrid.innerHTML = "";

    // Set header month and year
    monthYearLabel.textContent = `${monthNames[month]} ${year}`;

    // Get first day of month (0=Sun,...6=Sat)
    const firstDay = new Date(year, month, 1).getDay();

    // Get number of days in month
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Get number of days in previous month for leading disabled days
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    // Add disabled days from previous month to align first day
    for (let i = firstDay - 1; i >= 0; i--) {
      const dayNum = daysInPrevMonth - i;
      const dayEl = document.createElement("div");
      dayEl.textContent = dayNum;
      dayEl.className = "day disabled";
      daysGrid.appendChild(dayEl);
    }

    // Add days for current month
    for (let i = 1; i <= daysInMonth; i++) {
      const dayEl = document.createElement("div");
      dayEl.textContent = i;
      dayEl.className = "day";

      // Highlight current day
      if (
        i === currentDate.getDate() &&
        year === currentDate.getFullYear() &&
        month === currentDate.getMonth()
      ) {
        dayEl.classList.add("current-day");
        dayEl.setAttribute("aria-current", "date");
      }
      daysGrid.appendChild(dayEl);
    }

    // Optionally, fill trailing days from next month to complete weeks (not required)
    // Not adding trailing days to keep simple, but can be added if wanted
  }

  prevMonthBtn.addEventListener("click", () => {
    displayedMonth--;
    if (displayedMonth < 0) {
      displayedMonth = 11;
      displayedYear--;
    }
    renderCalendar(displayedMonth, displayedYear);
  });

  nextMonthBtn.addEventListener("click", () => {
    displayedMonth++;
    if (displayedMonth > 11) {
      displayedMonth = 0;
      displayedYear++;
    }
    renderCalendar(displayedMonth, displayedYear);
  });

  // initial render
  renderCalendar(displayedMonth, displayedYear);
})();

// Cources data fetched here

const courseContainer = document.getElementById("course-cards");
fetch("courses.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Failed to fetch courses");
    }
    return response.json();
  })
  .then((courses) => {
    courseContainer.innerHTML = courses
      .map((course, index) => {
        return `
            <div class="course-card">
                <div class="icon-badge">
                <span class="icon">${course.icon ?? ""}</span>
                <span class="badge">Active</span>
                </div>
                <h3 class="subject-title">${course.subjectTitle ?? ""}</h3>
                <p class="subject-description">${
                  course.subjectDescription ?? ""
                }</p>
                <div class="tags">
                
                </div>
                
                <button>Continue</button>
            </div>
            `;
      })
      .join("");
  })
  .catch((error) => {
    console.error("Error loading courses:", error);
  });
