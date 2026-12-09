

let editingAnnouncementId = null;

function audienceLabel(audience) {
  switch (audience) {
    case "all":         return "Everyone";
    case "instructors": return "Instructors";
    case "tas":         return "TAs";
    case "students":    return "Students";
    default:            return audience;
  }
}


function renderAnnouncements() {
  const search = document.getElementById("searchBox").value.trim().toLowerCase();
  const audienceFilter = document.getElementById("audienceFilter").value;
  const statusFilter = document.getElementById("statusFilter").value;

  let cards = "";
  let shown = 0;

  
  for (let i = announcements.length - 1; i >= 0; i--) {
    const a = announcements[i];
    const matchesSearch = a.title.toLowerCase().includes(search) || a.body.toLowerCase().includes(search);
    const matchesAudience = (audienceFilter === "any" || a.audience === audienceFilter);
    const matchesStatus = (statusFilter === "all" || a.status === statusFilter);
    if (!(matchesSearch && matchesAudience && matchesStatus)) {
      continue;
    }
    shown++;

    const publishButton = (a.status === "published")
      ? '<button class="btn btn-warn btn-sm" onclick="togglePublish(' + a.id + ')">Unpublish</button>'
      : '<button class="btn btn-ok btn-sm" onclick="togglePublish(' + a.id + ')">Publish</button>';

    cards += '<div class="ann-card ' + (a.status === "draft" ? "draft" : "") + '">' +
      "<h3>" + escapeHtml(a.title) + "</h3>" +
      '<div class="meta">' + statusBadge(a.status) + " " + badge("For: " + audienceLabel(a.audience), "blue") +
        "<br>By " + escapeHtml(getUserName(a.authorId)) + " &middot; " + a.createdAt + "</div>" +
      '<p class="body">' + escapeHtml(a.body) + "</p>" +
      '<button class="btn btn-light btn-sm" onclick="editAnnouncement(' + a.id + ')">Edit</button> ' +
      publishButton + " " +
      '<button class="btn btn-danger btn-sm" onclick="deleteAnnouncement(' + a.id + ')">Delete</button>' +
      "</div>";
  }

  if (shown === 0) {
    cards = '<div class="card">No announcements match your search.</div>';
  }
  document.getElementById("announcementList").innerHTML = cards;
  document.getElementById("resultCount").textContent = "Showing " + shown + " of " + announcements.length + " announcements";
}


function openAddAnnouncement() {
  editingAnnouncementId = null;
  document.getElementById("announcementForm").reset();
  clearErrors("announcementForm");
  document.getElementById("announcementModalTitle").textContent = "New Announcement";
  setRadioValue("announcementStatus", "published");
  updateBodyCounter();
  openModal("announcementModal");
}


function editAnnouncement(id) {
  const a = findById(announcements, id);
  if (a === null) { return; }
  editingAnnouncementId = id;
  document.getElementById("announcementForm").reset();
  clearErrors("announcementForm");
  document.getElementById("announcementModalTitle").textContent = "Edit Announcement #" + id;
  document.getElementById("announcementTitle").value = a.title;
  document.getElementById("announcementBody").value = a.body;
  document.getElementById("announcementAudience").value = a.audience;
  setRadioValue("announcementStatus", a.status);
  updateBodyCounter();
  openModal("announcementModal");
}


function updateBodyCounter() {
  const length = document.getElementById("announcementBody").value.length;
  const counter = document.getElementById("bodyCounter");
  counter.textContent = length + " / 500 characters";
  counter.style.color = (length > 500) ? "#c0392b" : "#6b7785";
}


function validateAnnouncementForm() {
  clearErrors("announcementForm");
  let ok = true;

  const title = document.getElementById("announcementTitle").value.trim();
  const body = document.getElementById("announcementBody").value.trim();
  const audience = document.getElementById("announcementAudience").value;

  if (title === "") {
    setError("announcementTitleError", "Title must be filled out");
    ok = false;
  } else if (title.length < 5 || title.length > 80) {
    setError("announcementTitleError", "Title must be between 5 and 80 characters");
    ok = false;
  }

  if (body === "") {
    setError("announcementBodyError", "Message must be filled out");
    ok = false;
  } else if (body.length < 10) {
    setError("announcementBodyError", "Message must have at least 10 characters");
    ok = false;
  } else if (body.length > 500) {
    setError("announcementBodyError", "Message can have at most 500 characters");
    ok = false;
  }

  if (audience === "") {
    setError("announcementAudienceError", "Please choose who will see this announcement");
    ok = false;
  }

  if (ok) {
    saveAnnouncement(title, body, audience);
  }
  return false;      
}


function saveAnnouncement(title, body, audience) {
  const status = getRadioValue("announcementStatus");

  if (editingAnnouncementId === null) {
    announcements.push({
      id: nextId(announcements),
      title: title,
      body: body,
      audience: audience,
      status: status,
      authorId: CURRENT_ADMIN_ID,
      createdAt: todayString()
    });
    showToast(status === "published" ? "Announcement published." : "Announcement saved as draft.");
  } else {
    const a = findById(announcements, editingAnnouncementId);
    a.title = title;
    a.body = body;
    a.audience = audience;
    a.status = status;
    showToast("Announcement updated.");
  }
  saveData();
  closeModal("announcementModal");
  renderAnnouncements();
}


function togglePublish(id) {
  const a = findById(announcements, id);
  if (a === null) { return; }
  a.status = (a.status === "published") ? "draft" : "published";
  saveData();
  renderAnnouncements();
  showToast(a.status === "published" ? "Announcement published." : "Announcement moved back to drafts.");
}


function deleteAnnouncement(id) {
  const a = findById(announcements, id);
  if (a === null) { return; }
  confirmDialog('Delete the announcement "' + a.title + '"?', function () {
    removeById(announcements, id);
    saveData();
    renderAnnouncements();
    showToast("Announcement deleted.");
  }, "Delete");
}

renderAnnouncements();
updateSidebarCounts();
