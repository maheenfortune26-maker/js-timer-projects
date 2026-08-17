let pressCount = 0;

document.addEventListener("keydown", function (event) {
  const key = event.key;

  // Conditional check: skip Space
  if (key === " ") return;

  pressCount++;

  // --- Update the big visual key display ---
  const keyVisual = document.getElementById("keyVisual");
  const keyChar   = document.getElementById("keyChar");

  keyChar.textContent = key;
  keyVisual.classList.add("flash");
  setTimeout(() => keyVisual.classList.remove("flash"), 120);

  // --- Inject a new row into the table ---
  const tbody = document.getElementById("tableBody");
  const row = document.createElement("tr");
  row.classList.add("new-row");

  const now = new Date();
  const time = now.toLocaleTimeString("en-US", { hour12: false });

  row.innerHTML = `
    <td>${pressCount}</td>
    <td class="key-cell">${key}</td>
    <td class="code-cell">${event.code}</td>
    <td>${time}</td>
  `;

  // Prepend so newest is always at top
  tbody.insertBefore(row, tbody.firstChild);
});

// Clear button resets the table and counter
document.getElementById("clearBtn").addEventListener("click", function () {
  document.getElementById("tableBody").innerHTML = "";
  pressCount = 0;
  document.getElementById("keyChar").textContent = "?";
});
