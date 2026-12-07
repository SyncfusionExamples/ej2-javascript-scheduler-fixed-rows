// Monday of the current week, so the demo always shows jobs.
var weekStart = (function () {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return d;
})();

// Technicians. Fixed: true pins a row when the Scheduler loads.
var technicians = [
    { Id: 1, Name: 'Maya Chen', Role: 'On-call engineer', Color: '#d64545', Fixed: true },
    { Id: 2, Name: 'Rapid Response', Role: 'Emergency crew', Color: '#e07b00', Fixed: true }
];

var names = [
    'Alex Morgan', 'Priya Nair', 'Chen Wei', 'Jordan Blake', 'Sofia Rossi',
    'Liam Carter', 'Aisha Khan', 'Mateo Diaz', 'Grace Kim', 'Noah Patel',
    'Elena Petrova', 'Omar Haddad', 'Hannah Lee', 'Lucas Silva', 'Zara Ahmed',
    'Ethan Brooks', 'Mia Novak', 'Ravi Iyer', 'Chloe Martin', 'Daniel Okafor',
    'Isla Murphy', 'Kenji Sato', 'Nora Lindqvist'
];
var roles = ['HVAC technician', 'Electrician', 'Plumber', 'Appliance technician'];
var colors = ['#357cd2', '#00a3a3', '#7b61ff', '#2e8b57'];

for (var i = 0; i < names.length; i++) {
    technicians.push({
        Id: i + 3,
        Name: names[i],
        Role: roles[i % roles.length],
        Color: colors[i % colors.length]
    });
}

// Jobs for Monday to Friday of the current week.
var jobTypes = ['HVAC repair', 'Panel inspection', 'Leak fix', 'Dryer service', 'Boiler check', 'Wiring upgrade'];
var jobs = [];
var jobId = 1;

for (var t = 0; t < technicians.length; t++) {
    var tech = technicians[t];
    for (var day = 0; day < 5; day++) {
        if ((t + day) % 3 === 0) { continue; } // leave some free days
        var start = new Date(weekStart);
        start.setDate(start.getDate() + day);
        start.setHours(8 + ((t * 3 + day * 2) % 8));
        var end = new Date(start);
        end.setHours(start.getHours() + 1 + ((t + day) % 3));
        jobs.push({
            Id: jobId++,
            Subject: tech.Fixed ? 'Emergency call-out' : jobTypes[(t + day) % jobTypes.length],
            StartTime: start,
            EndTime: end,
            TechnicianId: tech.Id
        });
    }
}
