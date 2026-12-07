// Backlog variant: an "Unassigned jobs" row pinned above the technicians.
// Uses datasource.js and index.css.
ej.schedule.Schedule.Inject(
    ej.schedule.TimelineViews,
    ej.schedule.TimelineMonth,
    ej.schedule.Resize,
    ej.schedule.DragAndDrop,
    ej.schedule.FixedRows
);

var BACKLOG_ID = 100; // ID of the backlog resource

// Only the backlog row is pinned in this variant.
technicians.forEach(function (tech) { tech.Fixed = false; });
technicians.unshift({
    Id: BACKLOG_ID,
    Name: 'Unassigned jobs',
    Role: 'Drag a job to a technician',
    Color: '#8a8f98',
    Fixed: true
});

// Incoming jobs that nobody has taken yet.
var incoming = [
    { Subject: 'No heat - urgent', day: 0, hour: 9, hours: 2 },
    { Subject: 'Breaker keeps tripping', day: 0, hour: 10, hours: 2 },
    { Subject: 'Water heater leak', day: 0, hour: 13, hours: 3 },
    { Subject: 'Washer install', day: 1, hour: 9, hours: 2 },
    { Subject: 'AC tune-up', day: 1, hour: 11, hours: 2 },
    { Subject: 'Outlet replacement', day: 2, hour: 14, hours: 1 }
];
incoming.forEach(function (item) {
    var start = new Date(weekStart);
    start.setDate(start.getDate() + item.day);
    start.setHours(item.hour);
    var end = new Date(start);
    end.setHours(start.getHours() + item.hours);
    jobs.push({
        Id: jobs.length + 1,
        Subject: item.Subject,
        StartTime: start,
        EndTime: end,
        TechnicianId: BACKLOG_ID
    });
});

function resourceHeaderTemplate(data) {
    var item = data.resourceData;
    var isBacklog = item.Id === BACKLOG_ID;

    var header = document.createElement('div');
    header.className = 'tech-header' + (isBacklog ? ' backlog-header' : '');

    // The backlog stays pinned, so it gets no star.
    if (!isBacklog) {
        var pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'tech-pin' + (data.isFixed ? ' pinned' : '');
        pin.textContent = data.isFixed ? '\u2605' : '\u2606';
        pin.title = data.isFixed ? 'Unpin' : 'Pin to top';
        pin.setAttribute('aria-label', (data.isFixed ? 'Unpin ' : 'Pin ') + item.Name);
        pin.setAttribute('aria-pressed', String(!!data.isFixed));
        pin.disabled = data.isFixed ? !data.canUnpin : !data.canPin;
        pin.addEventListener('click', function (e) {
            e.stopPropagation();
            if (data.isFixed) {
                data.unpin();
            } else {
                data.pin();
            }
        });
        header.appendChild(pin);
    }

    var avatar = document.createElement('span');
    avatar.className = 'tech-avatar';
    avatar.style.backgroundColor = item.Color;
    avatar.textContent = isBacklog ? '\u2630' : item.Name.charAt(0); // list icon for the queue

    var info = document.createElement('div');
    info.className = 'tech-info';
    var name = document.createElement('span');
    name.className = 'tech-name';
    name.textContent = item.Name;
    var role = document.createElement('span');
    role.className = 'tech-role';
    role.textContent = item.Role;
    info.appendChild(name);
    info.appendChild(role);

    header.appendChild(avatar);
    header.appendChild(info);
    return [header];
}

var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '650px',
    selectedDate: weekStart,
    currentView: 'TimelineWeek',
    views: ['TimelineDay', 'TimelineWeek', 'TimelineWorkWeek', 'TimelineMonth'],
    rowAutoHeight: true, // stack overlapping jobs so the whole queue is visible
    resourceHeaderTemplate: resourceHeaderTemplate,
    group: {
        resources: ['Technicians'],
        fixedRows: {
            enable: true,
            separatorPanelTemplate: '<div class="sep-panel">\u2193 Other technicians</div>',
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
        colorField: 'Color'
    }],
    actionComplete: function (args) {
        // A job moved out of (or back into) the backlog: save the new assignment.
        if (args.requestType === 'eventChanged') {
            args.changedRecords.forEach(function (job) {
                console.log(job.Subject + ' -> technician ' + job.TechnicianId); // replace with your API call
            });
        }
    },
    eventSettings: { dataSource: jobs }
});
scheduleObj.appendTo('#Schedule');
