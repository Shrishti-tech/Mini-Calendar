const monthYear = document.getElementById("monthYear");
const calendarDays = document.getElementById("calendarDays");
const selectedDate = document.getElementById("selectedDate");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentDate = new Date();

const months = [
    "January","February","March","April",
    "May","June","July","August",
    "September","October","November","December"
];

function renderCalendar() {

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    monthYear.textContent = `${months[month]} ${year}`;

    calendarDays.innerHTML = "";

    for(let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        empty.classList.add("empty");
        calendarDays.appendChild(empty);
    }

    const today = new Date();

    for(let day = 1; day <= totalDays; day++) {

        const dayBox = document.createElement("div");
        dayBox.classList.add("day");
        dayBox.textContent = day;

        if(
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ){
            dayBox.classList.add("today");
        }

        dayBox.addEventListener("click", () => {

            document
                .querySelectorAll(".day")
                .forEach(el => el.classList.remove("selected"));

            dayBox.classList.add("selected");

            const chosenDate = new Date(year, month, day);

            selectedDate.textContent =
                chosenDate.toLocaleDateString("en-US", {
                    weekday:"long",
                    day:"numeric",
                    month:"long",
                    year:"numeric"
                });
        });

        calendarDays.appendChild(dayBox);
    }
}

prevBtn.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextBtn.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

selectedDate.textContent =
new Date().toLocaleDateString("en-US", {
    weekday:"long",
    day:"numeric",
    month:"long",
    year:"numeric"
});

renderCalendar();
