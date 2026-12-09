

function renderStats() {
  let activeCourses = 0;
  for (let i = 0; i < courses.length; i++) {
    if (courses[i].status === "active") { activeCourses++; }
  }
  document.getElementById("statUsers").textContent = users.length;
  
  document.getElementById("statCourses").textContent = activeCourses;
  
}



function renderRecentAnnouncements() {
  let html = "";
  let count = 0;
  for (let i = announcements.length - 1; i >= 0 && count < 3; i--) {
    const a = announcements[i];
    html += "<tr>" +
      "<td><strong>" + escapeHtml(a.title) + "</strong><br><small>" + a.createdAt + "</small></td>" +
      "<td>" + statusBadge(a.status) + "</td></tr>";
    count++;
  }
  if (html === "") {
    html = '<tr class="empty-row"><td colspan="2">No announcements yet.</td></tr>';
  }
  document.getElementById("announcementBody").innerHTML = html;
}



function renderRoleSummary() {
  const roles = ["admin", "instructor", "ta", "student"];
  let rows = "";
  for (let r = 0; r < roles.length; r++) {
    let n = 0;
    for (let i = 0; i < users.length; i++) {
      if (users[i].role === roles[r]) { n++; }
    }
    rows += "<tr><td>" + roleBadge(roles[r]) + "</td><td><strong>" + n + "</strong></td></tr>";
  }
  document.getElementById("roleBody").innerHTML = rows;
}

function refreshDashboard() {
  renderStats();
 
  renderRecentAnnouncements();
  
  renderRoleSummary();
  updateSidebarCounts();
}

refreshDashboard();
