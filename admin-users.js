

let editingUserId = null;       


function renderUsers() {
  const search = document.getElementById("searchBox").value.trim().toLowerCase();
  const roleFilter = document.getElementById("roleFilter").value;
  const statusFilter = document.getElementById("statusFilter").value;

  let rows = "";
  let shown = 0;

  for (let i = 0; i < users.length; i++) {
    const u = users[i];

    const matchesSearch = u.name.toLowerCase().includes(search) || u.email.toLowerCase().includes(search);
    const matchesRole = (roleFilter === "all" || u.role === roleFilter);
    const matchesStatus = (statusFilter === "all" || u.status === statusFilter);
    if (!(matchesSearch && matchesRole && matchesStatus)) {
      continue;
    }
    shown++;

    const isMe = (u.id === CURRENT_ADMIN_ID);
    const approvalCell = (u.role === "instructor") ? statusBadge(u.approval) : "-";

    let toggleButton = "";
    let deleteButton = "";
    if (isMe) {
      toggleButton = '<button class="btn btn-light btn-sm" disabled title="You cannot change your own account here">Deactivate</button>';
      deleteButton = '<button class="btn btn-light btn-sm" disabled title="You cannot delete yourself">Delete</button>';
    } else {
      if (u.status === "active") {
        toggleButton = '<button class="btn btn-warn btn-sm" onclick="toggleUserStatus(' + u.id + ')">Deactivate</button>';
      } else {
        toggleButton = '<button class="btn btn-ok btn-sm" onclick="toggleUserStatus(' + u.id + ')">Activate</button>';
      }
      deleteButton = '<button class="btn btn-danger btn-sm" onclick="deleteUser(' + u.id + ')">Delete</button>';
    }

    rows += "<tr>" +
      "<td>" + u.id + "</td>" +
      "<td><strong>" + escapeHtml(u.name) + (isMe ? " (you)" : "") + "</strong><br><small>" + escapeHtml(u.email) + " &middot; " + escapeHtml(u.department) + "</small></td>" +
      "<td>" + roleBadge(u.role) + "</td>" +
      "<td>" + statusBadge(u.status) + "</td>" +
      "<td>" + approvalCell + "</td>" +
      '<td class="actions">' +
        '<button class="btn btn-light btn-sm" onclick="editUser(' + u.id + ')">Edit</button>' +
        toggleButton + deleteButton +
      "</td>" +
      "</tr>";
  }

  if (shown === 0) {
    rows = '<tr class="empty-row"><td colspan="6">No users match your search.</td></tr>';
  }

  document.getElementById("userTableBody").innerHTML = rows;
  document.getElementById("resultCount").textContent = "Showing " + shown + " of " + users.length + " users";
}


function openAddUser() {
  editingUserId = null;
  document.getElementById("userForm").reset();
  clearErrors("userForm");
  document.getElementById("userModalTitle").textContent = "Add New User";
  document.getElementById("passwordHint").textContent = "At least 8 characters.";
  setRadioValue("userStatus", "active");
  openModal("userModal");
}


function editUser(id) {
  const u = findById(users, id);
  if (u === null) { return; }

  editingUserId = id;
  document.getElementById("userForm").reset();
  clearErrors("userForm");
  document.getElementById("userModalTitle").textContent = "Edit User #" + id;
  document.getElementById("passwordHint").textContent = "Leave both password boxes empty to keep the current password.";

  document.getElementById("userName").value = u.name;
  document.getElementById("userEmail").value = u.email;
  document.getElementById("userRole").value = u.role;
  document.getElementById("userDepartment").value = u.department;
  setRadioValue("userStatus", u.status);
  openModal("userModal");
}


function validateUserForm() {
  clearErrors("userForm");
  let ok = true;

  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const role = document.getElementById("userRole").value;
  const department = document.getElementById("userDepartment").value.trim();
  const password = document.getElementById("userPassword").value;
  const confirm = document.getElementById("userConfirm").value;

  if (name === "") {
    setError("userNameError", "Name must be filled out");
    ok = false;
  } else if (name.length < 3) {
    setError("userNameError", "Name must have at least 3 characters");
    ok = false;
  }

  if (email === "") {
    setError("userEmailError", "E-mail must be filled out");
    ok = false;
  } else if (!isValidEmail(email)) {
    setError("userEmailError", "Enter a valid e-mail address, e.g. name@aiub.edu");
    ok = false;
  } else {
    for (let i = 0; i < users.length; i++) {
      if (users[i].email.toLowerCase() === email.toLowerCase() && users[i].id !== editingUserId) {
        setError("userEmailError", "This e-mail is already used by another account");
        ok = false;
      }
    }
  }

  if (role === "") {
    setError("userRoleError", "Please choose a role");
    ok = false;
  }

  if (department === "") {
    setError("userDepartmentError", "Department must be filled out");
    ok = false;
  }

  const passwordRequired = (editingUserId === null);
  if (passwordRequired || password !== "" || confirm !== "") {
    if (password.length < 8) {
      setError("userPasswordError", "Password must have at least 8 characters");
      ok = false;
    } else if (password !== confirm) {
      setError("userConfirmError", "Password and Confirm Password must match");
      ok = false;
    }
  }

  
  if (ok && editingUserId !== null) {
    const old = findById(users, editingUserId);
    const taught = countCoursesOfInstructor(editingUserId);
    if (old.role === "instructor" && role !== "instructor" && taught > 0) {
      setError("userRoleError", "This instructor still teaches " + taught + " course(s). Reassign them first.");
      ok = false;
    }
  }

  if (ok) {
    saveUser(name, email, role, department);
  }

  
  return false;
}


function saveUser(name, email, role, department) {
  const status = getRadioValue("userStatus");

  if (editingUserId === null) {
    
    const newUser = {
      id: nextId(users),
      name: name,
      email: email,
      role: role,
      department: department,
      approval: "approved",          
      status: status,
      createdAt: todayString()
    };
    users.push(newUser);
    showToast(roleLabel(role) + " account created for " + name + ".");
  } else {
    
    const u = findById(users, editingUserId);
    if (u.role !== "instructor" && role === "instructor") {
      u.approval = "approved";       
    }
    u.name = name;
    u.email = email;
    u.role = role;
    u.department = department;
    u.status = status;
    showToast("Changes saved for " + name + ".");
  }

  saveData();
  closeModal("userModal");
  renderUsers();
  updateSidebarCounts();
}


function toggleUserStatus(id) {
  const u = findById(users, id);
  if (u === null) { return; }

  if (u.status === "active") {
    confirmDialog("Deactivate " + u.name + "? They will not be able to log in until you activate the account again.", function () {
      u.status = "inactive";
      saveData();
      renderUsers();
      showToast(u.name + " was deactivated.");
    }, "Deactivate");
  } else {
    u.status = "active";
    saveData();
    renderUsers();
    showToast(u.name + " was activated.");
  }
}


function deleteUser(id) {
  const u = findById(users, id);
  if (u === null) { return; }

  const taught = countCoursesOfInstructor(id);
  if (taught > 0) {
    showToast(u.name + " still teaches " + taught + " course(s). Reassign or delete those courses first.", true);
    return;
  }

  let message = "Delete " + u.name + " permanently? This cannot be undone.";
  if (u.role === "student") {
    message += " Their integrity reports will be deleted too.";
  }

  confirmDialog(message, function () {
    removeById(users, id);
    
    reports = reports.filter(function (r) { return r.studentId !== id; });
    saveData();
    renderUsers();
    updateSidebarCounts();
    showToast(u.name + " was deleted.");
  }, "Delete");
}


renderUsers();
updateSidebarCounts();
