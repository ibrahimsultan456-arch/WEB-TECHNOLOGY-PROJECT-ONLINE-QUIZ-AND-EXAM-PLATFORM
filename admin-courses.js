

let editingCourseId = null;


function fillSubjectLists() {
  let formOptions = '<option value="">-- Select subject --</option>';
  let filterOptions = '<option value="all">All subjects</option>';
  for (let i = 0; i < subjects.length; i++) {
    const option = '<option value="' + subjects[i].id + '">' + escapeHtml(subjects[i].name) + "</option>";
    formOptions += option;
    filterOptions += option;
  }
  document.getElementById("courseSubject").innerHTML = formOptions;
  document.getElementById("subjectFilter").innerHTML = filterOptions;
}


function fillInstructorList(currentId) {
  let options = '<option value="">-- Select instructor --</option>';
  for (let i = 0; i < users.length; i++) {
    const u = users[i];
    if (u.role !== "instructor") { continue; }
    const available = (u.approval === "approved" && u.status === "active");
    if (available || u.id === currentId) {
      options += '<option value="' + u.id + '">' + escapeHtml(u.name) + " (" + escapeHtml(u.department) + ")</option>";
    }
  }
  document.getElementById("courseInstructor").innerHTML = options;
}


function renderCourses() {
  const search = document.getElementById("searchBox").value.trim().toLowerCase();
  const statusFilter = document.getElementById("statusFilter").value;
  const subjectFilter = document.getElementById("subjectFilter").value;

  let rows = "";
  let shown = 0;

  for (let i = 0; i < courses.length; i++) {
    const c = courses[i];
    const matchesSearch = c.title.toLowerCase().includes(search) ||
                          getUserName(c.instructorId).toLowerCase().includes(search);
    const matchesStatus = (statusFilter === "all" || c.status === statusFilter);
    const matchesSubject = (subjectFilter === "all" || String(c.subjectId) === subjectFilter);
    if (!(matchesSearch && matchesStatus && matchesSubject)) {
      continue;
    }
    shown++;

    let archiveButton = "";
    if (c.status === "archived") {
      archiveButton = '<button class="btn btn-ok btn-sm" onclick="setCourseStatus(' + c.id + ", 'active')\">Restore</button>";
    } else {
      archiveButton = '<button class="btn btn-warn btn-sm" onclick="setCourseStatus(' + c.id + ", 'archived')\">Archive</button>";
    }

    rows += "<tr>" +
      "<td>" + c.id + "</td>" +
      "<td><strong>" + escapeHtml(c.title) + "</strong></td>" +
      "<td>" + escapeHtml(getSubjectName(c.subjectId)) + "</td>" +
      "<td>" + escapeHtml(getUserName(c.instructorId)) + "</td>" +
      "<td>" + (c.enrollment === "open" ? "Open" : "Approval-based") + "</td>" +
      "<td>" + c.students + "</td>" +
      "<td>" + statusBadge(c.status) + "</td>" +
      '<td class="actions">' +
        '<button class="btn btn-light btn-sm" onclick="editCourse(' + c.id + ')">Edit</button>' +
        archiveButton +
        '<button class="btn btn-danger btn-sm" onclick="deleteCourse(' + c.id + ')">Delete</button>' +
      "</td></tr>";
  }

  if (shown === 0) {
    rows = '<tr class="empty-row"><td colspan="8">No courses match your search.</td></tr>';
  }
  document.getElementById("courseTableBody").innerHTML = rows;
  document.getElementById("resultCount").textContent = "Showing " + shown + " of " + courses.length + " courses";
}


function openAddCourse() {
  if (subjects.length === 0) {
    showToast("Create a subject first, then add a course.", true);
    return;
  }
  editingCourseId = null;
  document.getElementById("courseForm").reset();
  clearErrors("courseForm");
  fillSubjectLists();
  fillInstructorList(null);
  setRadioValue("courseEnrollment", "open");
  document.getElementById("courseStatus").value = "draft";
  document.getElementById("courseModalTitle").textContent = "Add New Course";
  openModal("courseModal");
}


function editCourse(id) {
  const c = findById(courses, id);
  if (c === null) { return; }
  editingCourseId = id;
  document.getElementById("courseForm").reset();
  clearErrors("courseForm");
  fillSubjectLists();
  fillInstructorList(c.instructorId);

  document.getElementById("courseModalTitle").textContent = "Edit Course #" + id;
  document.getElementById("courseTitle").value = c.title;
  document.getElementById("courseSubject").value = String(c.subjectId);
  document.getElementById("courseInstructor").value = String(c.instructorId);
  setRadioValue("courseEnrollment", c.enrollment);
  document.getElementById("courseStatus").value = c.status;
  openModal("courseModal");
}


function validateCourseForm() {
  clearErrors("courseForm");
  let ok = true;

  const title = document.getElementById("courseTitle").value.trim();
  const subjectId = document.getElementById("courseSubject").value;
  const instructorId = document.getElementById("courseInstructor").value;

  if (title === "") {
    setError("courseTitleError", "Course title must be filled out");
    ok = false;
  } else if (title.length < 5) {
    setError("courseTitleError", "Course title must have at least 5 characters");
    ok = false;
  } else {
    for (let i = 0; i < courses.length; i++) {
      if (courses[i].title.toLowerCase() === title.toLowerCase() && courses[i].id !== editingCourseId) {
        setError("courseTitleError", "A course with this title already exists");
        ok = false;
      }
    }
  }

  if (subjectId === "") {
    setError("courseSubjectError", "Please choose a subject");
    ok = false;
  }
  if (instructorId === "") {
    setError("courseInstructorError", "Please choose an instructor");
    ok = false;
  }

  if (ok) {
    saveCourse(title, Number(subjectId), Number(instructorId));
  }
  return false;      
}


function saveCourse(title, subjectId, instructorId) {
  const enrollment = getRadioValue("courseEnrollment");
  const status = document.getElementById("courseStatus").value;

  if (editingCourseId === null) {
    courses.push({
      id: nextId(courses),
      title: title,
      subjectId: subjectId,
      instructorId: instructorId,
      enrollment: enrollment,
      status: status,
      students: 0
    });
    showToast('Course "' + title + '" was created.');
  } else {
    const c = findById(courses, editingCourseId);
    c.title = title;
    c.subjectId = subjectId;
    c.instructorId = instructorId;
    c.enrollment = enrollment;
    c.status = status;
    showToast('Course "' + title + '" was updated.');
  }
  saveData();
  closeModal("courseModal");
  renderCourses();
}


function setCourseStatus(id, newStatus) {
  const c = findById(courses, id);
  if (c === null) { return; }
  c.status = newStatus;
  saveData();
  renderCourses();
  showToast('"' + c.title + '" is now ' + newStatus + ".");
}


function deleteCourse(id) {
  const c = findById(courses, id);
  if (c === null) { return; }
  confirmDialog('Delete the course "' + c.title + '"? Its quizzes, questions and enrolments will be removed too. Archive it instead if you may need it later.', function () {
    removeById(courses, id);
    saveData();
    renderCourses();
    showToast('Course "' + c.title + '" was deleted.');
  }, "Delete");
}

fillSubjectLists();
renderCourses();
updateSidebarCounts();
