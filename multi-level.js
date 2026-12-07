// Multi-level variant: Teams > Technicians. Uses datasource.js and index.css.
ej.schedule.Schedule.Inject(
    ej.schedule.TimelineViews,
    ej.schedule.TimelineMonth,
    ej.schedule.Resize,
    ej.schedule.DragAndDrop,
    ej.schedule.FixedRows
);

// Parent level: teams. Fixed: true pins the team and all its technicians.
var teams = [
    { Id: 1, Name: 'Emergency', Color: '#d64545', Fixed: true },
    { Id: 2, Name: 'HVAC', Color: '#357cd2' },
    { Id: 3, Name: 'Electrical', Color: '#00a3a3' },
    { Id: 4, Name: 'Plumbing', Color: '#7b61ff' },
    { Id: 5, Name: 'Appliance repair', Color: '#2e8b57' }
];

// Child level: link each technician to a team through TeamId.
var teamByRole = {
    'HVAC technician': 2,
    'Electrician': 3,
    'Plumber': 4,
    'Appliance technician': 5
};
technicians.forEach(function (tech) {
    tech.TeamId = teamByRole[tech.Role] || 1; // on-call and emergency crew -> team 1
    tech.Fixed = false; // pin whole teams in this variant
});

// Jobs need the team too, so each job maps to a team row and a technician row.
jobs.forEach(function (job) {
    var tech = technicians.filter(function (t) { return t.Id === job.TechnicianId; })[0];
    job.TeamId = tech.TeamId;
});

function resourceHeaderTemplate(data) {
    var item = data.resourceData;
    var isTeam = data.resource.name === 'Teams';

    var header = document.createElement('div');
    header.className = 'tech-header' + (isTeam ? ' team-header' : '');

    var pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'tech-pin' + (data.isFixed ? ' pinned' : '');
    pin.textContent = data.isFixed ? '\u2605' : '\u2606';
    pin.title = data.isFixed ? 'Unpin' : 'Pin to top';
    pin.setAttribute('aria-label', (data.isFixed ? 'Unpin ' : 'Pin ') + item.Name);
    pin.setAttribute('aria-pressed', String(!!data.isFixed));
    // canUnpin is true only for the top row of a pinned block.
    pin.disabled = data.isFixed ? !data.canUnpin : !data.canPin;
    pin.addEventListener('click', function (e) {
        e.stopPropagation();
        if (data.isFixed) {
            data.unpin();
        } else {
            data.pin();
        }
    });

    var avatar = document.createElement('span');
    avatar.className = 'tech-avatar';
    avatar.style.backgroundColor = item.Color;
    avatar.textContent = item.Name.charAt(0);

    var info = document.createElement('div');
    info.className = 'tech-info';
    var name = document.createElement('span');
    name.className = 'tech-name';
    name.textContent = item.Name;
    var subtitle = document.createElement('span');
    subtitle.className = 'tech-role';
    if (isTeam) {
        subtitle.textContent = 'Team';
    } else if (data.isFixed && data.canUnpin && data.path.length) {
        // A technician pinned without their team: show the team from the path.
        subtitle.textContent = data.path.join(' / ') + ' team';
    } else {
        subtitle.textContent = item.Role;
    }
    info.appendChild(name);
    info.appendChild(subtitle);

    header.appendChild(pin);
    header.appendChild(avatar);
    header.appendChild(info);
    return [header];
}

var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '600px',
    selectedDate: weekStart,
    currentView: 'TimelineWeek',
    views: ['TimelineDay', 'TimelineWeek', 'TimelineWorkWeek', 'TimelineMonth'],
    resourceHeaderTemplate: resourceHeaderTemplate,
    group: {
        resources: ['Teams', 'Technicians'],
        fixedRows: { enable: true }
    },
    resources: [{
        field: 'TeamId',
        title: 'Team',
        name: 'Teams',
        dataSource: teams,
        idField: 'Id',
        textField: 'Name',
        colorField: 'Color'
    }, {
        field: 'TechnicianId',
        title: 'Technician',
        name: 'Technicians',
        dataSource: technicians,
        idField: 'Id',
        textField: 'Name',
        colorField: 'Color',
        groupIDField: 'TeamId'
    }],
    eventSettings: { dataSource: jobs }
});
scheduleObj.appendTo('#Schedule');
