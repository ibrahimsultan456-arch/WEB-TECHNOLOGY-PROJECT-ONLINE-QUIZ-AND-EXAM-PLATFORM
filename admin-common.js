

const STORAGE_KEY = "quizPlatformAdminData";
const CURRENT_ADMIN_ID = 1;          

let users = [];
let subjects = [];
let courses = [];
let announcements = [];



function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);          
}

function defaultData() {
  return {
    users: [
      { id: 1,  name: "Admin User",        email: "admin@quizplatform.edu",   role: "admin",      department: "Administration", approval: "approved", status: "active",   createdAt: daysAgo(200) },
      { id: 2,  name: "Dr. Nusrat Jahan",  email: "nusrat.jahan@aiub.edu",    role: "instructor", department: "CSE",            approval: "approved", status: "active",   createdAt: daysAgo(150) },
      { id: 3,  name: "Mr. Imran Hossain", email: "imran.hossain@aiub.edu",   role: "instructor", department: "CSE",            approval: "approved", status: "active",   createdAt: daysAgo(140) },
      { id: 4,  name: "Dr. Farhana Akter", email: "farhana.akter@aiub.edu",   role: "instructor", department: "Mathematics",    approval: "approved", status: "active",   createdAt: daysAgo(130) },
      { id: 5,  name: "Mr. Kamal Uddin",   email: "kamal.uddin@aiub.edu",     role: "instructor", department: "Physics",        approval: "approved", status: "active",   createdAt: daysAgo(120) },
      { id: 6,  name: "Ms. Lamia Sharmin", email: "lamia.sharmin@aiub.edu",   role: "instructor", department: "English",        approval: "approved", status: "active",   createdAt: daysAgo(110) },
      { id: 7,  name: "Ms. Sadia Rahman",  email: "sadia.rahman@aiub.edu",    role: "instructor", department: "CSE",            approval: "pending",  status: "active",   createdAt: daysAgo(2) },
      { id: 8,  name: "Dr. Tanvir Ahmed",  email: "tanvir.ahmed@aiub.edu",    role: "instructor", department: "Mathematics",    approval: "pending",  status: "active",   createdAt: daysAgo(3) },
      { id: 9,  name: "Mr. Rafiq Islam",   email: "rafiq.islam@aiub.edu",     role: "instructor", department: "English",        approval: "pending",  status: "active",   createdAt: daysAgo(1) },
      { id: 10, name: "Mr. Jahid Hasan",   email: "jahid.hasan@aiub.edu",     role: "instructor", department: "Physics",        approval: "rejected", status: "active",   createdAt: daysAgo(12) },
      { id: 11, name: "Nabila Chowdhury",  email: "nabila.chowdhury@aiub.edu", role: "ta",        department: "CSE",            approval: "approved", status: "active",   createdAt: daysAgo(90) },
      { id: 12, name: "Shakil Mahmud",     email: "shakil.mahmud@aiub.edu",   role: "ta",         department: "Mathematics",    approval: "approved", status: "active",   createdAt: daysAgo(85) },
      { id: 13, name: "Raisa Karim",       email: "raisa.karim@aiub.edu",     role: "ta",         department: "CSE",            approval: "approved", status: "inactive", createdAt: daysAgo(80) },
      { id: 14, name: "Rahim Uddin",       email: "rahim.uddin@student.aiub.edu",   role: "student", department: "CSE",         approval: "approved", status: "active",   createdAt: daysAgo(60) },
      { id: 15, name: "Nadia Sultana",     email: "nadia.sultana@student.aiub.edu", role: "student", department: "CSE",         approval: "approved", status: "active",   createdAt: daysAgo(58) },
      { id: 16, name: "Karim Hossain",     email: "karim.hossain@student.aiub.edu", role: "student", department: "Mathematics", approval: "approved", status: "active",   createdAt: daysAgo(55) },
      { id: 17, name: "Tasnim Ara",        email: "tasnim.ara@student.aiub.edu",    role: "student", department: "Physics",     approval: "approved", status: "active",   createdAt: daysAgo(50) },
      { id: 18, name: "Mehedi Hasan",      email: "mehedi.hasan@student.aiub.edu",  role: "student", department: "CSE",         approval: "approved", status: "inactive", createdAt: daysAgo(45) },
      { id: 19, name: "Sumaiya Akter",     email: "sumaiya.akter@student.aiub.edu", role: "student", department: "English",     approval: "approved", status: "active",   createdAt: daysAgo(40) }
    ],
    subjects: [
      { id: 1, name: "Programming",      description: "Programming fundamentals, problem solving and lab courses." },
      { id: 2, name: "Mathematics",      description: "Calculus, algebra and discrete mathematics." },
      { id: 3, name: "Physics",          description: "Mechanics, waves, electricity and magnetism." },
      { id: 4, name: "English",          description: "Academic reading, writing and communication." },
      { id: 5, name: "Web and Database", description: "Web technologies, database design and SQL." }
    ],
    courses: [
      { id: 1, title: "CSC 1101 Introduction to Programming", subjectId: 1, instructorId: 2, enrollment: "open",     status: "active",   students: 42 },
      { id: 2, title: "CSC 3215 Web Technologies",            subjectId: 5, instructorId: 2, enrollment: "approval", status: "active",   students: 38 },
      { id: 3, title: "CSC 2209 Database Systems",            subjectId: 5, instructorId: 3, enrollment: "approval", status: "active",   students: 35 },
      { id: 4, title: "MAT 1102 Calculus I",                  subjectId: 2, instructorId: 4, enrollment: "open",     status: "active",   students: 60 },
      { id: 5, title: "MAT 2101 Linear Algebra",              subjectId: 2, instructorId: 4, enrollment: "approval", status: "draft",    students: 0 },
      { id: 6, title: "PHY 1101 Physics I",                   subjectId: 3, instructorId: 5, enrollment: "open",     status: "active",   students: 48 },
      { id: 7, title: "ENG 1101 Academic English",            subjectId: 4, instructorId: 6, enrollment: "open",     status: "active",   students: 52 },
      { id: 8, title: "CSC 1102 Programming Lab",             subjectId: 1, instructorId: 3, enrollment: "open",     status: "archived", students: 30 }
    ],
    announcements: [
      { id: 1, title: "Welcome to the new semester",      body: "Classes start on Sunday. Please check your course pages for the quiz schedule.", audience: "all",         status: "published", authorId: 1, createdAt: daysAgo(14) },
      { id: 2, title: "Instructor approval process",      body: "New instructor accounts are reviewed within two working days. You will be notified by e-mail.", audience: "instructors", status: "published", authorId: 1, createdAt: daysAgo(9) },
      { id: 3, title: "Quiz integrity policy",            body: "Multiple logins and very fast submissions are flagged automatically and reviewed by the admin.", audience: "students",    status: "published", authorId: 1, createdAt: daysAgo(6) },
      { id: 4, title: "TA orientation session",           body: "A short orientation for all teaching assistants will be held next week. Date to be confirmed.", audience: "tas",         status: "draft",     authorId: 1, createdAt: daysAgo(2) },
      { id: 5, title: "Scheduled maintenance on Friday",  body: "The platform will be unavailable from 2:00 AM to 4:00 AM on Friday for maintenance.", audience: "all",         status: "published", authorId: 1, createdAt: daysAgo(1) }
    ],
    
  };
}


function useData(data) {
  users = data.users;
  subjects = data.subjects;
  courses = data.courses;
  announcements = data.announcements;
  
}

function loadData() {
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    console.log("localStorage is not available, using temporary data.");
  }

  if (saved) {
    useData(JSON.parse(saved));
  } else {
    useData(defaultData());
    saveData();
  }
  console.log("Admin data loaded: " + users.length + " users, " + courses.length + " courses");
}

function saveData() {
  const data = { users: users, subjects: subjects, courses: courses, announcements: announcements };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.log("Could not save data: " + e);
  }
}

function resetData() {
  confirmDialog("Reset all admin data back to the starting demo data? Your changes will be lost.", function () {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.log(e);
    }
    location.reload();
  }, "Reset");
}


function nextId(list) {
  let max = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i].id > max) {
      max = list[i].id;
    }
  }
  return max + 1;
}

function findById(list, id) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      return list[i];
    }
  }
  return null;
}

function removeById(list, id) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      list.splice(i, 1);         
      return true;
    }
  }
  return false;
}


function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function todayString() {
  return new Date().toISOString().slice(0, 10);
}

function timeAgo(dateString) {
  const days = Math.round((new Date(todayString()) - new Date(dateString)) / 86400000);
  if (days <= 0) { return "Today"; }
  if (days === 1) { return "Yesterday"; }
  return days + " days ago";
}

function getUserName(id) {
  const u = findById(users, id);
  if (u === null) { return "Deleted user"; }
  return u.name;
}

function getSubjectName(id) {
  const s = findById(subjects, id);
  if (s === null) { return "-"; }
  return s.name;
}

function countCoursesOfInstructor(id) {
  let n = 0;
  for (let i = 0; i < courses.length; i++) {
    if (courses[i].instructorId === id) { n++; }
  }
  return n;
}

function countCoursesOfSubject(id) {
  let n = 0;
  for (let i = 0; i < courses.length; i++) {
    if (courses[i].subjectId === id) { n++; }
  }
  return n;
}


function badge(text, color) {
  return '<span class="badge badge-' + color + '">' + escapeHtml(text) + "</span>";
}

function roleLabel(role) {
  switch (role) {
    case "admin":      return "Admin";
    case "instructor": return "Instructor";
    case "ta":         return "TA";
    case "student":    return "Student";
    default:           return role;
  }
}

function roleBadge(role) {
  let color = "grey";
  switch (role) {
    case "admin":      color = "blue";  break;
    case "instructor": color = "green"; break;
    case "ta":         color = "amber"; break;
    default:           color = "grey";
  }
  return badge(roleLabel(role), color);
}

function statusBadge(status) {
  let color = "grey";
  if (status === "active" || status === "approved" || status === "published" || status === "resolved") {
    color = "green";
  } else if (status === "pending" || status === "draft" || status === "medium") {
    color = "amber";
  } else if (status === "rejected" || status === "high" || status === "open") {
    color = "red";
  } else if (status === "low") {
    color = "blue";
  }
  return badge(status, color);
}


function setError(errorId, message) {
  const el = document.getElementById(errorId);
  el.textContent = message;
  el.style.color = "#c0392b";              
}

function clearErrors(formId) {
  const spans = document.getElementById(formId).querySelectorAll(".error");
  for (let i = 0; i < spans.length; i++) {
    spans[i].textContent = "";
  }
}

function getRadioValue(name) {
  const radios = document.getElementsByName(name);
  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      return radios[i].value;
    }
  }
  return "";
}

function setRadioValue(name, value) {
  const radios = document.getElementsByName(name);
  for (let i = 0; i < radios.length; i++) {
    radios[i].checked = (radios[i].value === value);
  }
}


function openModal(id) {
  const overlay = document.getElementById(id);
  overlay.style.display = "flex";
  const first = overlay.querySelector("input:not([type=hidden]), select, textarea");
  if (first) {
    first.focus();
  }
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}


function confirmDialog(message, onYes, yesLabel) {
  let box = document.getElementById("confirmModal");

  if (box === null) {
    box = document.createElement("div");
    box.id = "confirmModal";
    box.className = "modal-overlay";
    box.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="confirmTitle">' +
      '<h2 id="confirmTitle">Please confirm</h2>' +
      '<p id="confirmText"></p>' +
      '<div class="modal-actions">' +
      '<button type="button" class="btn btn-light" onclick="closeModal(\'confirmModal\')">Cancel</button>' +
      '<button type="button" class="btn btn-danger" id="confirmYes">Confirm</button>' +
      "</div></div>";
    document.body.appendChild(box);
  }

  document.getElementById("confirmText").textContent = message;
  const yes = document.getElementById("confirmYes");
  yes.textContent = yesLabel || "Confirm";
  yes.onclick = function () {
    closeModal("confirmModal");
    onYes();
  };
  openModal("confirmModal");
  yes.focus();
}

function showToast(message, isError) {
  const old = document.getElementById("toast");
  if (old) {
    old.remove();
  }
  const t = document.createElement("div");
  t.id = "toast";
  t.className = isError ? "toast error-toast" : "toast";
  t.textContent = message;
  document.body.appendChild(t);
  setTimeout(function () { t.remove(); }, 3200);
}


document.addEventListener("click", function (event) {
  if (event.target.classList.contains("modal-overlay")) {
    event.target.style.display = "none";
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    const overlays = document.querySelectorAll(".modal-overlay");
    for (let i = 0; i < overlays.length; i++) {
      overlays[i].style.display = "none";
    }
  }
});

function countPendingInstructors() {
  let n = 0;
  for (let i = 0; i < users.length; i++) {
    if (users[i].role === "instructor" && users[i].approval === "pending") { n++; }
  }
  return n;
}



function updateSidebarCounts() {
  const items = [
    { id: "pendingCount", value: countPendingInstructors() },
    
  ];
  for (let i = 0; i < items.length; i++) {
    const el = document.getElementById(items[i].id);
    if (el) {
      el.textContent = items[i].value;
      el.style.display = items[i].value > 0 ? "inline-block" : "none";
    }
  }
}


function setApproval(userId, newStatus) {
  const u = findById(users, userId);
  if (u === null) { return; }
  u.approval = newStatus;
  saveData();
  updateSidebarCounts();
  if (newStatus === "approved") {
    showToast(u.name + " was approved.");
  } else if (newStatus === "rejected") {
    showToast(u.name + " was rejected.");
  }
}

loadData();
