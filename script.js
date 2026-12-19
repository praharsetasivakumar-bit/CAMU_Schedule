const periods = ["9:00 - 9:50", "9:50 - 10:40", "10:40 - 10:55", "10:55 - 11:45", "11:45 - 12:35",
                 "12:35 - 1:30", "1:30 - 2:20", "2:20 - 3:10"];
const S = {
  dbms: ["CS3501", "Database Management Systems", "Dr. R. Meena", "A-204", "Theory"],
  os: ["CS3502", "Operating Systems", "Prof. S. Karthik", "A-204", "Theory"],
  cn: ["CS3503", "Computer Networks", "Dr. P. Lakshmi", "A-205", "Theory"],
  se: ["CS3504", "Software Engineering", "Prof. V. Anand", "A-204", "Theory"],
  dbl: ["CS3511", "DBMS Laboratory", "Dr. R. Meena", "Lab-2", "Lab"],
  osl: ["CS3512", "OS Laboratory", "Prof. S. Karthik", "Lab-3", "Lab"],
  mini: ["CS3513", "Mini Project", "Prof. V. Anand", "Lab-1", "Project"],
  free: null, brk: "break"
};
// null = free period; "break" = short break row (period 3) and lunch (period 6)
const timetable = {
  Monday:    [S.dbms, S.os, "break", S.cn, S.se, "break", S.dbl, S.dbl],
  Tuesday:   [S.cn, S.dbms, "break", S.se, S.os, "break", S.osl, S.osl],
  Wednesday: [S.os, S.se, "break", S.dbms, S.cn, "break", S.free, S.mini],
  Thursday:  [S.se, S.cn, "break", S.os, S.dbms, "break", S.mini, S.mini],
  Friday:    [S.dbms, S.os, "break", S.cn, S.free, "break", S.se, S.free],
  Saturday:  [S.cn, S.se, "break", S.dbms, S.os, "break", S.free, S.free]
};
const days = Object.keys(timetable);
const now = new Date();
const todayName = now.toLocaleDateString("en-US", { weekday: "long" });
let selected = days.includes(todayName) ? todayName : "Monday";

document.getElementById("today").textContent =
  now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short", year: "numeric" });

const group = document.getElementById("days");
days.forEach(day => {
  group.insertAdjacentHTML("beforeend", `
    <input type="radio" class="btn-check" name="day" id="d-${day}" ${day === selected ? "checked" : ""}>
    <label class="btn btn-outline-primary" for="d-${day}">${day}${day === todayName ? " (Today)" : ""}</label>`);
  document.getElementById("d-" + day).addEventListener("change", () => { selected = day; render(); });
});

function render() {
  const lunchSeen = [];
  document.getElementById("caption").textContent = selected + " timetable";
  document.getElementById("rows").innerHTML = timetable[selected].map((slot, i) => {
    const time = periods[i];
    if (slot === "break") {
      const label = i === 2 ? "Short Break" : "Lunch Break";
      return `<tr class="break-row"><td colspan="7">${time} &nbsp; ${label}</td></tr>`;
    }
    const num = i + 1 - timetable[selected].slice(0, i).filter(s => s === "break").length;
    if (!slot) return `<tr class="table-light text-muted"><td>${num}</td><td>${time}</td><td colspan="5">Free period</td></tr>`;
    const [code, name, faculty, room, type] = slot;
    const badge = type === "Lab" ? "success" : type === "Project" ? "warning" : "primary";
    return `<tr><td>${num}</td><td>${time}</td><td>${code}</td><td>${name}</td><td>${faculty}</td>
      <td>${room}</td><td><span class="badge text-bg-${badge}">${type}</span></td></tr>`;
  }).join("");
}
render();
