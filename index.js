// Optional: register your Syncfusion license key to remove the trial banner.
// ej.base.registerLicense('YOUR_LICENSE_KEY');

// Inject the timeline views, interactions and the FixedRows module.
ej.schedule.Schedule.Inject(
    ej.schedule.TimelineViews,
    ej.schedule.TimelineMonth,
    ej.schedule.Resize,
    ej.schedule.DragAndDrop,
    ej.schedule.FixedRows
);

// Resource header: pin/unpin star, avatar, name and role.
function resourceHeaderTemplate(data) {
    var tech = data.resourceData;

    var header = document.createElement('div');
    header.className = 'tech-header';

    // Star button that pins or unpins this technician.
    var pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'tech-pin' + (data.isFixed ? ' pinned' : '');
    pin.textContent = data.isFixed ? '\u2605' : '\u2606'; // filled or outlined star
    pin.title = data.isFixed ? 'Unpin' : 'Pin to top';
    pin.setAttribute('aria-label', (data.isFixed ? 'Unpin ' : 'Pin ') + tech.Name);
    pin.setAttribute('aria-pressed', String(!!data.isFixed));
    pin.disabled = data.isFixed ? !data.canUnpin : !data.canPin;
    pin.addEventListener('click', function (e) {
        e.stopPropagation(); // don't select the resource cell
        if (data.isFixed) {
            data.unpin();
        } else {
            data.pin();
        }
    });

    // Colored avatar with the technician's initial.
    var avatar = document.createElement('span');
    avatar.className = 'tech-avatar';
    avatar.style.backgroundColor = tech.Color;
    avatar.textContent = tech.Name.charAt(0);

    // Name and role.
    var info = document.createElement('div');
    info.className = 'tech-info';
    var name = document.createElement('span');
    name.className = 'tech-name';
    name.textContent = tech.Name;
    var role = document.createElement('span');
    role.className = 'tech-role';
    role.textContent = tech.Role;
    info.appendChild(name);
    info.appendChild(role);

    header.appendChild(pin);
    header.appendChild(avatar);
    header.appendChild(info);
    return [header];
}

// Pin limits and storage.
var MAX_PINNED = 4;
var STORAGE_KEY = 'dispatch-pinned-technicians';

// Restore pins saved in a previous session (overrides Fixed in the data).
(function restorePins() {
    var saved = null;
    try {
        saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch (e) {
        saved = null; // storage unavailable or invalid
    }
    if (!Array.isArray(saved)) { return; }
    technicians.forEach(function (tech) {
        tech.Fixed = saved.indexOf(tech.Id) > -1;
    });
})();

// Save the IDs of the pinned technicians.
function savePins(fixedResources) {
    var ids = fixedResources.map(function (r) { return r.resourceData.Id; });
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (e) {
        // storage unavailable: pins last for this session only
    }
}

// Show how many technicians are pinned, with their names as a tooltip.
function updatePinnedBadge() {
    var pinned = scheduleObj.getFixedResources();
    var badge = document.getElementById('pinned-badge');
    badge.textContent = 'Pinned: ' + pinned.length;
    badge.title = pinned.map(function (r) { return r.resourceData.Name; }).join(', ');
}

function showMessage(text) {
    document.getElementById('pin-message').textContent = text;
}

var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '600px',
    selectedDate: weekStart,
    currentView: 'TimelineWeek',
    views: ['TimelineDay', 'TimelineWeek', 'TimelineWorkWeek', 'TimelineMonth'],
    resourceHeaderTemplate: resourceHeaderTemplate,
    group: {
        resources: ['Technicians'],
        fixedRows: {
            enable: true, // keep rows with Fixed: true at the top
            // Labelled separator: count under the resource column, accent line across the timeline.
            separatorPanelTemplate: '<div class="sep-panel">\u2605 ${count} pinned</div>',
            separatorTimeTemplate: '<div class="sep-time"></div>'
        }
    },
    resources: [{
        field: 'TechnicianId',
        title: 'Technician',
        name: 'Technicians',
        dataSource: technicians,
        idField: 'Id',
        textField: 'Name',
        colorField: 'Color',
        fixedField: 'Fixed' // optional: 'Fixed' is the default field name
    }],
    actionBegin: function (args) {
        // Block a pin that would exceed the limit.
        if (args.requestType === 'resourceFix' && args.currentFixedResources.length > MAX_PINNED) {
            args.cancel = true;
            showMessage('You can pin up to ' + MAX_PINNED + ' technicians. Unpin one first.');
        }
    },
    actionComplete: function (args) {
        // Save pins after every pin or unpin.
        if (args.requestType === 'resourceFixed' || args.requestType === 'resourceUnfixed') {
            savePins(args.currentFixedResources);
            showMessage('');
        }
    },
    dataBound: updatePinnedBadge,
    eventSettings: { dataSource: jobs }
});
scheduleObj.appendTo('#Schedule');
