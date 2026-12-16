var data = [
    // Parent 1: Project Planning
    {
        TaskID: 1,
        TaskName: 'Project Planning',
        StartDate: new Date('01/12/2026'),
        Duration: 5,
        CalendarId: 'fourDay'
    },
    {
        TaskID: 2,
        TaskName: 'Requirement Analysis',
        StartDate: new Date('01/12/2026'),
        Duration: 5,
        ParentID: 1,
        CalendarId: 'fourDay'
    },
    {
        TaskID: 3,
        TaskName: 'Stakeholder Meeting',
        StartDate: new Date('01/12/2026'),
        Duration: 5,
        ParentID: 1,
        CalendarId: 'thirdDay'
    },
    {
        TaskID: 4,
        TaskName: 'Feasibility Study',
        StartDate: new Date('01/12/2026'),
        Duration: 5,
        ParentID: 1,
        CalendarId: 'standardWeek'
    },
    {
        TaskID: 5,
        TaskName: 'Planning Approval',
        StartDate: new Date('01/12/2026'),
        Duration: 5,
        ParentID: 1,
        CalendarId: 'oneDay'
    },

    // Parent 2: Design Phase
    {
        TaskID: 6,
        TaskName: 'Design Phase',
        StartDate: new Date('01/19/2026'),
        Duration: 5,
        CalendarId: 'oneDay'
    },
    {
        TaskID: 7,
        TaskName: 'UI Design',
        StartDate: new Date('01/19/2026'),
        Duration: 4,
        ParentID: 6,
        CalendarId: 'fourDay'
    },
    {
        TaskID: 8,
        TaskName: 'UX Design',
        StartDate: new Date('01/19/2026'),
        Duration: 4,
        ParentID: 6,
        CalendarId: 'thirdDay'
    },
    {
        TaskID: 9,
        TaskName: 'Architecture Design',
        StartDate: new Date('01/19/2026'),
        Duration: 4,
        ParentID: 6,
        CalendarId: 'standardWeek'
    },
    {
        TaskID: 10,
        TaskName: 'Design Review',
        StartDate: new Date('01/19/2026'),
        Duration: 4,
        ParentID: 6,
        CalendarId: 'oneDay'
    },

    // Parent 3: Development Phase
    {
        TaskID: 11,
        TaskName: 'Development Phase',
        StartDate: new Date('01/26/2026'),
        Duration: 5,
        CalendarId: 'standardWeek'
    },
    {
        TaskID: 12,
        TaskName: 'Frontend Development',
        StartDate: new Date('01/26/2026'),
        Duration: 6,
        ParentID: 11,
        CalendarId: 'fourDay'
    },
    {
        TaskID: 13,
        TaskName: 'Backend Development',
        StartDate: new Date('01/26/2026'),
        Duration: 6,
        ParentID: 11,
        CalendarId: 'oneDay'
    },
    {
        TaskID: 14,
        TaskName: 'Database Development',
        StartDate: new Date('01/26/2026'),
        Duration: 6,
        ParentID: 11,
        CalendarId: 'thirdDay'
    },
    {
        TaskID: 15,
        TaskName: 'API Integration',
        StartDate: new Date('01/26/2026'),
        Duration: 6,
        ParentID: 11,
        CalendarId: 'standardWeek'
    },

    // Parent 4: Testing Phase
    {
        TaskID: 16,
        TaskName: 'Testing Phase',
        StartDate: new Date('02/09/2026'),
        Duration: 5,
        CalendarId: 'fourDay'
    },
    {
        TaskID: 17,
        TaskName: 'Unit Testing',
        StartDate: new Date('02/09/2026'),
        Duration: 5,
        ParentID: 16,
        CalendarId: 'fourDay'
    },
    {
        TaskID: 18,
        TaskName: 'Integration Testing',
        StartDate: new Date('02/09/2026'),
        Duration: 6,
        ParentID: 16,
        CalendarId: 'thirdDay'
    },
    {
        TaskID: 19,
        TaskName: 'Performance Testing',
        StartDate: new Date('02/09/2026'),
        Duration: 4,
        ParentID: 16,
        CalendarId: 'standardWeek'
    },
    {
        TaskID: 20,
        TaskName: 'Bug Fixing',
        StartDate: new Date('02/09/2026'),
        Duration: 7,
        ParentID: 16,
        CalendarId: 'oneDay'
    },

    // Parent 5: Deployment Phase
    {
        TaskID: 21,
        TaskName: 'Deployment Phase',
        StartDate: new Date('02/23/2026'),
        Duration: 5,
        CalendarId: 'oneDay'
    },
    {
        TaskID: 22,
        TaskName: 'Environment Setup',
        StartDate: new Date('02/23/2026'),
        Duration: 4,
        ParentID: 21,
        CalendarId: 'fourDay'
    },
    {
        TaskID: 23,
        TaskName: 'Build Preparation',
        StartDate: new Date('02/23/2026'),
        Duration: 5,
        ParentID: 21,
        CalendarId: 'thirdDay'
    },
    {
        TaskID: 24,
        TaskName: 'Production Deployment',
        StartDate: new Date('02/23/2026'),
        Duration: 3,
        ParentID: 21,
        CalendarId: 'standardWeek'
    },
    {
        TaskID: 25,
        TaskName: 'Deployment Verification',
        StartDate: new Date('02/23/2026'),
        Duration: 4,
        ParentID: 21,
        CalendarId: 'oneDay'
    },

    // Parent 6: Project Closure
    {
        TaskID: 26,
        TaskName: 'Project Closure',
        StartDate: new Date('03/09/2026'),
        Duration: 5,
        CalendarId: 'standardWeek'
    },
    {
        TaskID: 27,
        TaskName: 'Documentation',
        StartDate: new Date('03/09/2026'),
        Duration: 5,
        ParentID: 26,
        CalendarId: 'fourDay'
    },
    {
        TaskID: 28,
        TaskName: 'Knowledge Transfer',
        StartDate: new Date('03/09/2026'),
        Duration: 4,
        ParentID: 26,
        CalendarId: 'thirdDay'
    },
    {
        TaskID: 29,
        TaskName: 'Final Review',
        StartDate: new Date('03/09/2026'),
        Duration: 3,
        ParentID: 26,
        CalendarId: 'standardWeek'
    },
    {
        TaskID: 30,
        TaskName: 'Project Sign-off',
        StartDate: new Date('03/09/2026'),
        Duration: 2,
        ParentID: 26,
        CalendarId: 'oneDay'
    }
];
var ganttChart = new ej.gantt.Gantt({
    dataSource: data,
    height: '450px',
    taskFields: {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        duration: 'Duration',
        parentID: 'ParentID',
        calendarId: 'CalendarId'
    },
    projectStartDate: new Date('01/05/2026'),
    calendarSettings: {
        projectCalendar: {
            workingTime: [
                { from: 8, to: 16 }
            ]
        },

        taskCalendars: [
            {
                calendarId: 'fourDay',
                workWeek: [
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday'
                ],
                workingTime: [
                    { from: 8, to: 16 }
                ]
            },
            {
                calendarId: 'oneDay',
                workWeek: [
                    'Monday',
                    'Tuesday'
                ],
                workingTime: [
                    { from: 8, to: 16 }
                ]
            },
            {
                calendarId: 'thirdDay',
                workWeek: [
                    'Monday',
                    'Tuesday',
                    'Wednesday'
                ],
                workingTime: [
                    { from: 8, to: 16 }
                ]
            },
            {
                calendarId: 'standardWeek',
                workWeek: [
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday'
                ],
                workingTime: [
                    { from: 8, to: 16 }
                ]
            }
        ]
    }
});

ganttChart.appendTo('#Gantt');
