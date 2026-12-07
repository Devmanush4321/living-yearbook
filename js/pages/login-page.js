// ============================================================
// js/pages/login-page.js
// Job: make the login screen respond to the person.
//   1. The Show / Hide button switches the password between dots and letters.
//   2. Pressing Log in stops the page from reloading, checks the boxes,
//      and shows a message in the message area.
// It does NOT log anyone in yet. That needs the database and auth.js (later files).
//
// How it fits:
//   - login.html builds the boxes and buttons. This file finds them by their id names:
//       login-form, college-id, password, toggle-password, message
//   - Later, the line marked "FUTURE" below will call auth.js, which talks to the database.
//     Screens never talk to the database directly. They only ask auth.js.
// ============================================================


// ---------- 1. FIND THE PIECES ON THE PAGE ----------
// "document" means the whole page. getElementById finds one element by its id.
// "const" means: this name will always point to this same element.
// Each name below now stands for one thing from login.html.
// This only works because the script tag sits at the bottom of login.html,
// after these elements already exist.
const loginForm = document.getElementById("login-form");
const collegeIdBox = document.getElementById("college-id");
const passwordBox = document.getElementById("password");
const toggleButton = document.getElementById("toggle-password");
const messageLine = document.getElementById("message");

// DEBUG: delete the // to check that every piece was found.
// If any line prints "null", that id is missing or misspelled in login.html.
// console.log(loginForm, collegeIdBox, passwordBox, toggleButton, messageLine);


// ---------- 2. THE SHOW / HIDE BUTTON ----------
// addEventListener means: "when this happens to this element, run the code in the brackets".
// Here, "click" is the thing that happens, and function () { ... } is the code that runs.
toggleButton.addEventListener("click", function () {

  // The password box has a "type". "password" shows dots, "text" shows the letters.
  // "===" means "is exactly equal to".
  if (passwordBox.type === "password") {
    passwordBox.type = "text";               // show the letters
    toggleButton.textContent = "Hide";       // the button now offers to hide them again
  } else {
    passwordBox.type = "password";           // back to dots
    toggleButton.textContent = "Show";
  }

  // DEBUG: delete the // to see which mode the box is in after each click.
  // console.log("password box type is now:", passwordBox.type);
});


// ---------- 3. PRESSING LOG IN ----------
// The form announces "submit" when the person presses the Log in button or presses Enter in a box.
// The code receives that announcement as "event".
loginForm.addEventListener("submit", function (event) {

  // By default a browser reloads the page when a form is submitted. We do NOT want that,
  // because we want to run our own checks first. This line cancels the reload.
  event.preventDefault();

  // Read what was typed. .value is the text in a box.
  // .trim() removes spaces at the start and end, so "  " counts as empty.
  // The password is NOT trimmed, because spaces can be part of a real password.
  const collegeId = collegeIdBox.value.trim();
  const password = passwordBox.value;

  // Clear any old message first.
  messageLine.textContent = "";

  // DEBUG: delete the // to see what was read.
  // The password itself is NOT printed on purpose. Only its length is, so no password
  // ever appears in the browser's console.
  // console.log("college id:", collegeId, "| password length:", password.length);

  // CHECK: are both boxes really filled?
  // "||" means "or". "return" stops the function here, so the code below does not run.
  if (collegeId === "" || password === "") {
    messageLine.textContent = "Please fill in both boxes.";
    return;
  }

  // FUTURE: this is where the real login will go. It will look like this:
  //   const result = await login(collegeId, password);   // login() will live in js/auth.js
  //   if (result.error) { messageLine.textContent = "That ID or password did not match. Try again?"; return; }
  //   window.location.href = "feed.html";                // on success, open the room feed
  // Do not switch these on yet. login() does not exist until we build auth.js.

  // For now, show a plain message so you can see this code ran.
  messageLine.textContent = "Login is not connected yet. It comes in a later step.";
});