# Pin Key Resources with JavaScript Scheduler Fixed Rows

This sample builds a technician dispatch board with the [Syncfusion JavaScript Scheduler](https://www.syncfusion.com/scheduler-sdk/javascript-scheduler) and uses its fixed rows feature to keep critical resources visible while everyone else scrolls beneath them:

- **Pinned from data:** the on-call engineer and the emergency crew stay at the top from the moment the Scheduler loads.
- **Pinned by dispatchers:** a star in each resource header pins or unpins that technician at runtime.
- **Saved and controlled:** pins are saved in the browser, a limit stops dispatchers from pinning too many rows, and a badge shows the pinned count.
- **Labeled boundary:** a custom separator shows the live pinned count between the pinned and scrolling rows.

Two extra pages show pinning whole teams with multi-level grouping, and a pinned unassigned-jobs queue for drag-to-assign dispatching.

![JavaScript Scheduler dispatch board with two pinned technicians, star buttons in the resource headers and a "2 pinned" separator](images/dispatch-board.png)

## Pages

| Page | What it shows |
|---|---|
| `index.html` | The main dispatch board: rows pinned from data, star buttons to pin and unpin, saved pins, a pin limit, a pinned-count badge and a custom separator. |
| `multi-level.html` | Teams > Technicians grouping. Pinning a team pins all of its technicians; a technician can also be pinned on their own. |
| `backlog.html` | An "Unassigned jobs" queue pinned above the technicians. Drag a job onto a technician to assign it, or star a technician to bring their row next to the queue. |

![Team dispatch board with the Emergency team and its technicians pinned, plus one technician pinned on his own](images/team-board.png)

![Starring a technician brings their row under the pinned "Unassigned jobs" queue, then a job is dragged onto it](images/job-queue.gif)

## Features shown

| Feature | API |
|---|---|
| Turn on fixed rows | `FixedRows` module, `group.fixedRows.enable` |
| Pin rows from data | `Fixed` field in the resource data (`resources[].fixedField`, default `'Fixed'`) |
| Pin and unpin at runtime | `pin()`, `unpin()`, `isFixed`, `canPin`, `canUnpin` in `resourceHeaderTemplate` |
| Limit the number of pinned rows | `actionBegin` with `requestType: 'resourceFix'` and `args.cancel` |
| Save pins after every change | `actionComplete` with `requestType: 'resourceFixed'` / `'resourceUnfixed'` and `currentFixedResources` |
| Show the pinned count | `getFixedResources()` method in the `dataBound` event |
| Pin whole teams | Multi-level `group.resources` with `groupIDField`; `path` in the header template |
| Custom separator | `separatorPanelTemplate` and `separatorTimeTemplate` with the `${count}` placeholder |
| Drag jobs between pinned and scrolling rows | `DragAndDrop` module; `actionComplete` with `requestType: 'eventChanged'` |

## Prerequisites

- A modern web browser.
- An internet connection. The Syncfusion scripts and the Tailwind 3 theme load from the Syncfusion CDN (version 35.2.15, the release that introduced fixed rows).

No build step or package installation is needed.

## Run the sample

1. Clone or download this repository.
2. Open `index.html`, `multi-level.html` or `backlog.html` in your browser.

You can also serve the folder with any static web server, for example:

```bash
npx serve .
```

The sample always shows the current week, because the jobs are generated relative to today's date.

## Project structure

| File | Purpose |
|---|---|
| `index.html` | Main dispatch board page. Loads the theme and scripts, and holds the pinned-count badge and message area. |
| `multi-level.html` | Team dispatch board page. |
| `backlog.html` | Dispatch board with the unassigned-jobs queue. |
| `datasource.js` | Shared data: 25 technicians (two with `Fixed: true`) and about 80 jobs for the current week. |
| `index.js` | Main board: resource header template with the star button, pin limit, saved pins, badge and custom separator. |
| `multi-level.js` | Adds the team level, links technicians and jobs to teams, and adapts the header template for team rows. |
| `backlog.js` | Adds the "Unassigned jobs" resource and incoming jobs, hides the star on the queue row, and logs assignments. |
| `index.css` | Styles for all three pages: header template, toolbar, separator strip and team and queue rows. |

## Customize the board

Settings at the top of `index.js`:

| Variable | Default | Meaning |
|---|---|---|
| `MAX_PINNED` | `4` | Maximum number of pinned rows. Pinning one more is cancelled and a message is shown. |
| `STORAGE_KEY` | `'dispatch-pinned-technicians'` | `localStorage` key for the saved pins. Clear it to return to the pins defined in the data. |

In `backlog.js`, `BACKLOG_ID` (`100`) is the ID of the queue resource. Give it an ID that no other resource uses.

To use your own data, replace the arrays in `datasource.js`. Each technician needs `Id`, `Name`, `Role` and `Color`, plus `Fixed: true` to pin them on load. Each job needs `Id`, `Subject`, `StartTime`, `EndTime` and `TechnicianId`.

The pins in `index.html` are saved per browser. To share them across devices, replace `savePins` in `index.js` with a call to your API, and set `Fixed` on each technician from the saved IDs before the Scheduler is created.

## Things to know

- Fixed rows work in Timeline Day, Week, Work Week and Month, and in Timeline Year with vertical orientation.
- The pinned region takes up to half the space below the headers and scrolls on its own beyond that. At least one row always stays in the scrolling region.
- On phones and tablets, grouped views use compact view by default, which shows one resource at a time. Set `group.enableCompactView` to `false` to show the full timeline with pinned rows.

## License key

The sample runs with the trial build and shows a trial banner. If you have a license, register your key at the top of each page's script (`index.js`, `multi-level.js` or `backlog.js`) before the Scheduler is created:

```javascript
ej.base.registerLicense('YOUR_LICENSE_KEY');
```

See the [licensing overview](https://ej2.syncfusion.com/documentation/licensing/overview) for details.

## Resources

- [Blog post: Pin Key Resources with JavaScript Scheduler Fixed Rows](#) [TODO: add the blog URL once published]
- [Fixed rows documentation](https://help.syncfusion.com/scheduler-sdk/javascript/schedule/fixed-rows)
- [Resources documentation](https://help.syncfusion.com/scheduler-sdk/javascript/schedule/resources)
- [JavaScript Scheduler getting started](https://help.syncfusion.com/scheduler-sdk/javascript/schedule/getting-started)
- [JavaScript Scheduler demos](https://ej2.syncfusion.com/demos/#/tailwind3/schedule/timeline-resources.html)
- [Community forum](https://www.syncfusion.com/forums/scheduler-sdk)
- [Support](https://support.syncfusion.com/create)
