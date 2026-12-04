const windows = workspace.stackingOrder;

// Get all the window names
// More about the window API:
// https://develop.kde.org/docs/plasma/kwin/api/#kwinwindow
// for (let w of windows) {
//   print(w.caption);
// }

// Get the current desktop
// print(workspace.currentDesktop);

// Get the name of the desktop
// print(workspace.currentDesktop.name);

// Get the number of the desktop
// print(workspace.currentDesktop.x11DesktopNumber);

// Test if window is on current desktop
// const curDesktop = workspace.currentDesktop
//
// for (let w of windows) {
//   if (w.desktops[0] == curDesktop) {
//       print(w.caption + " is on current desktop")
//   }
// }

// Check if window is excluded from capture
// const curDesktop = workspace.currentDesktop
//
// for (let w of windows) {
//   if (w.desktops[0] == curDesktop) {
//     if (w.excludeFromCapture == true) {
//       w.excludeFromCapture = false
//     }
//   }
// }

// Check if desktop is changed
// workspace.currentDesktopChanged.connect((prev, next) =>
//   print(`Desktop changed ${prev.x11DesktopNumber} -> ${next.x11DesktopNumber}`),
// );

// Check which window is added
// Meaning a new application window is opened
// Aparently opening the application launcher is considered opening: plasmashell
// Opening krunner just returns empty
workspace.windowAdded.connect((window) => print(`Added: ${window.caption}`));

// Now check for window close
// Works as intended 👍
workspace.windowRemoved.connect((window) =>
  print(`Removed: ${window.caption}`),
);
