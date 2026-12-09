

let editingSubjectId = null;


function renderSubjects() {
  const search = document.getElementById("searchBox").value.trim().toLowerCase();
  let rows = "";
  let shown = 0;

  for (let i = 0; i < subjects.length; i++) {
    const s = subjects[i];
    if (!s.name.toLowerCase().includes(search)) {
      continue;
    }
    shown++;
    const n = countCoursesOfSubject(s.id);

    rows += "<tr>" +
      "<td>" + s.id + "</td>" +
      "<td><strong>" + escapeHtml(s.name) + "</strong></td>" +
      "<td>" + escapeHtml(s.description) + "</td>" +
      "<td>" + n + "</td>" +
      '<td class="actions">' +
        '<button class="btn btn-light btn-sm" onclick="editSubject(' + s.id + ')">Edit</button>' +
        '<button class="btn btn-danger btn-sm" onclick="deleteSubject(' + s.id + ')">Delete</button>' +
      "</td></tr>";
  }

  if (shown === 0) {
    rows = '<tr class="empty-row"><td colspan="5">No subjects found.</td></tr>';
  }
  document.getElementById("subjectTableBody").innerHTML = rows;
  document.getElementById("resultCount").textContent = "Showing " + shown + " of " + subjects.length + " subjects";
}


function openAddSubject() {
  editingSubjectId = null;
  document.getElementById("subjectForm").reset();
  clearErrors("subjectForm");
  document.getElementById("subjectModalTitle").textContent = "Add New Subject";
  openModal("subjectModal");
}


function editSubject(id) {
  const s = findById(subjects, id);
  if (s === null) { return; }
  editingSubjectId = id;
  document.getElementById("subjectForm").reset();
  clearErrors("subjectForm");
  document.getElementById("subjectModalTitle").textContent = "Edit Subject #" + id;
  document.getElementById("subjectName").value = s.name;
  document.getElementById("subjectDescription").value = s.description;
  openModal("subjectModal");
}


function validateSubjectForm() {
  clearErrors("subjectForm");
  let ok = true;
  const name = document.getElementById("subjectName").value.trim();
  const description = document.getElementById("subjectDescription").value.trim();

  if (name === "") {
    setError("subjectNameError", "Subject name must be filled out");
    ok = false;
  } else if (name.length < 3 || name.length > 40) {
    setError("subjectNameError", "Name must be between 3 and 40 characters");
    ok = false;
  } else {
    for (let i = 0; i < subjects.length; i++) {
      if (subjects[i].name.toLowerCase() === name.toLowerCase() && subjects[i].id !== editingSubjectId) {
        setError("subjectNameError", "A subject with this name already exists");
        ok = false;
      }
    }
  }

  if (description === "") {
    setError("subjectDescriptionError", "Description must be filled out");
    ok = false;
  } else if (description.length > 150) {
    setError("subjectDescriptionError", "Description can have at most 150 characters (now " + description.length + ")");
    ok = false;
  }

  if (ok) {
    saveSubject(name, description);
  }
  return false;      
}


function saveSubject(name, description) {
  if (editingSubjectId === null) {
    subjects.push({ id: nextId(subjects), name: name, description: description });
    showToast('Subject "' + name + '" was added.');
  } else {
    const s = findById(subjects, editingSubjectId);
    s.name = name;
    s.description = description;
    showToast('Subject "' + name + '" was updated.');
  }
  saveData();
  closeModal("subjectModal");
  renderSubjects();
}


function deleteSubject(id) {
  const s = findById(subjects, id);
  if (s === null) { return; }

  const n = countCoursesOfSubject(id);
  if (n > 0) {
    showToast('"' + s.name + '" has ' + n + " course(s). Move or delete those courses first.", true);
    return;
  }

  confirmDialog('Delete the subject "' + s.name + '"?', function () {
    removeById(subjects, id);
    saveData();
    renderSubjects();
    showToast('Subject "' + s.name + '" was deleted.');
  }, "Delete");
}

renderSubjects();
updateSidebarCounts();
