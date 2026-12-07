// ============================================================
// js/pages/signup-page.js
// Job: make the sign up screen respond to the person.
//   1. The Show / Hide button switches the password between dots and letters.
//   2. Pressing Sign up stops the page from reloading, checks the boxes,
//      and shows a message in the message area.
// It does NOT create an account yet. That needs the database and auth.js (later files).
//
// How it fits:
//   - signup.html builds the boxes and buttons. This file finds them by their id names:
//       signup-form, invite-code, college-id, display-name, password, toggle-password, message
//   - It works almost exactly like login-page.js. The Show / Hide part is the same,
//     so later we may move it into one shared file (js/ui.js) instead of copying it.
//   - Later, the line marked "FUTURE" will call auth.js, which talks to the database.
//     Screens never talk to the database directly. They only ask auth.js.
// ============================================================


// ---------- 1. FIND THE PIECES ON THE PAGE ----------
// "document" means the whole page. getElementById finds one element by its id.
// "const" means: this name will always point to this same element.
// This works because the script tag sits at the bottom of signup.html,
// after these elements already exist.
const signupForm = document.getElementById("signup-form");
const inviteCodeBox = document.getElementById("invite-code");
const collegeIdBox = document.getElementById("college-id");
const displayNameBox = document.getElementById("display-name");
const passwordBox = document.getElementById("password");
const toggleButton = document.getElementById("toggle-password");
const messageLine = document.getElementById("message");

// A setting we can change in one place: the shortest password allowed.
// It must match the minlength="8" written in signup.html.
const MIN_PASSWORD_LENGTH = 8;

// DEBUG: delete the // to check that every piece was found.
// If any one prints "null", that id is missing or misspelled in signup.html.
// console.log(signupForm, inviteCodeBox, collegeIdBox, displayNameBox, passwordBox, toggleButton, messageLine);


// ---------- 2. THE SHOW / HIDE BUTTON ----------
// addEventListener means: "when this happens to this element, run the code in the brackets".
// Here, "click" is what happens, and function () { ... } is the code that runs.
toggleButton.addEventListener("click", function () {

  // "password" shows dots. "text" shows the letters. "===" means "is exactly equal to".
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


// ---------- 3. PRESSING SIGN UP ----------
// The form announces "submit" when Sign up is pressed, or Enter is pressed in a box.
// The code receives that announcement as "event".
signupForm.addEventListener("submit", function (event) {

  // Stop the browser from reloading the page. We want to run our own checks first.
  event.preventDefault();

  // Read what was typed. .value is the text in a box.
  // .trim() removes spaces at the start and end.
  // The password is NOT trimmed, because spaces can be part of a real password.
  const inviteCode = inviteCodeBox.value.trim();
  const collegeId = collegeIdBox.value.trim();
  const displayName = displayNameBox.value.trim();     // may be empty. That is allowed.
  const password = passwordBox.value;

  // Clear any old message first.
  messageLine.textContent = "";

  // DEBUG: delete the // to see what was read.
  // The password itself is NOT printed on purpose. Only its length is.
  // console.log("invite:", inviteCode, "| id:", collegeId, "| name:", displayName, "| password length:", password.length);

  // CHECK 1: are the required boxes really filled?
  // "||" means "or". "return" stops the function here, so the code below does not run.
  // The display name is not checked, because it is optional.
  if (inviteCode === "" || collegeId === "" || password === "") {
    messageLine.textContent = "Please fill in the invite code, college ID and password.";
    return;
  }

  // CHECK 2: is the password long enough?
  // .length is how many characters the text has. "<" means "is less than".
  // The browser already checks this before we get here. We check again anyway,
  // because it costs nothing and a browser check can be bypassed.
  if (password.length < MIN_PASSWORD_LENGTH) {
    messageLine.textContent = "Your password needs at least " + MIN_PASSWORD_LENGTH + " characters.";
    return;
  }

  // FUTURE: this is where the real sign up will go. It will look like this:
  //   const result = await signUp(inviteCode, collegeId, displayName, password);   // signUp() will live in js/auth.js
  //   if (result.error) { messageLine.textContent = "We could not sign you up. Check the invite code and try again."; return; }
  //   window.location.href = "login.html";      // or the waiting screen, if the room needs approval
  // Do not switch these on yet. signUp() does not exist until we build auth.js.

  // For now, show a plain message so you can see this code ran.
  messageLine.textContent = "Sign up is not connected yet. It comes in a later step.";
});