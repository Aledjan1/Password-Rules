const passwordInput = document.querySelector("#password-input");
const togglePassword = document.querySelector("#toggle-password");
const requirementsCount = document.querySelector("#requirements-count");
const progressBar = document.querySelector("#progress-bar");
const lengthRule = document.querySelector("#length-rule");
const uppercaseRule = document.querySelector("#uppercase-rule");
const lowercaseRule = document.querySelector("#lowercase-rule");
const numberRule = document.querySelector("#number-rule");
const symbolRule = document.querySelector("#symbol-rule");
const spaceRule = document.querySelector("#space-rule");
const passwordStatus = document.querySelector("#password-status");
const resetBtn = document.querySelector("#reset-btn");

function checkLength(password) {
  return password.length >= 8;
}

function checkUppercase(password) {
  let upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for (let i = 0; i < password.length; i++) {
    if (upperCase.includes(password[i])) {
      return true;
    }
  }
  return false;
}

function checkLowercase(password) {
  let lowerCase = "abcdefghijklmnopqrstuvwxyz";
  for (let i = 0; i < password.length; i++) {
    if (lowerCase.includes(password[i])) {
      return true;
    }
  }
  return false;
}

function checkNumber(password) {
  let numbers = "0123456789";
  for (let i = 0; i < password.length; i++) {
    if (numbers.includes(password[i])) {
      return true;
    }
  }
  return false;
}

function checkSpecialChar(password) {
  let specialChar = "!@#$%^&*()-_+=?.,:;/|~[]{}<>";
  for (let i = 0; i < password.length; i++) {
    if (specialChar.includes(password[i])) {
      return true;
    }
  }
  return false;
}

function checkSpace(password) {
  if (password === "" || password.includes(" ")) {
    return false;
  }
  return true;
}

function updateRule(check, element) {
  if (check(passwordInput.value) === true) {
    element.classList.add("valid");
    element.classList.remove("invalid");
  } else {
    element.classList.add("invalid");
    element.classList.remove("valid");
  }
}

function requirCount() {
  const count = document.querySelectorAll(".valid");
  requirementsCount.textContent = `${count.length}/6`;
  return count.length;
}

function proBar() {
  const count = requirCount();
  const bar = (count / 6) * 100;
  progressBar.style.width = `${bar}%`;
  if (bar === 100) {
    progressBar.classList.add("complete");
  } else {
    progressBar.classList.remove("complete");
  }
  updateStatus(count);
}

function updateStatus(count) {
  if (passwordInput.value === "") {
    passwordStatus.textContent = "Enter a password to begin";
    passwordStatus.classList.remove("success", "failed");
  } else if (count === 6) {
    passwordStatus.textContent = "Password meets all requirements";
    passwordStatus.classList.add("success");
    passwordStatus.classList.remove("failed");
  } else {
    passwordStatus.textContent = "Password does not meet all requirements";
    passwordStatus.classList.add("failed");
    passwordStatus.classList.remove("success");
  }
}

function showHiddenPassword() {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.textContent = "Hide";
  } else {
    passwordInput.type = "password";
    togglePassword.textContent = "Show";
  }
}

togglePassword.addEventListener("click", function () {
  showHiddenPassword();
});

passwordInput.addEventListener("input", function () {
  updateRule(checkLength, lengthRule);
  updateRule(checkUppercase, uppercaseRule);
  updateRule(checkLowercase, lowercaseRule);
  updateRule(checkNumber, numberRule);
  updateRule(checkSpecialChar, symbolRule);
  updateRule(checkSpace, spaceRule);
  proBar();
});

resetBtn.addEventListener("click", function () {
  passwordInput.value = "";
  passwordInput.type = "password";
  togglePassword.textContent = "Show";
  lengthRule.classList.remove("valid", "invalid");
  uppercaseRule.classList.remove("valid", "invalid");
  lowercaseRule.classList.remove("valid", "invalid");
  numberRule.classList.remove("valid", "invalid");
  symbolRule.classList.remove("valid", "invalid");
  spaceRule.classList.remove("valid", "invalid");
  requirementsCount.textContent = "0/6";
  progressBar.style.width = "0%";
  progressBar.classList.remove("complete");
  passwordStatus.textContent = "Enter a password to begin";
  passwordStatus.classList.remove("success");
  passwordStatus.classList.remove("failed");
});
