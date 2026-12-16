# EJ2 Gantt task-specific work week

This sample demonstrates how to configure task-specific work weeks in the Syncfusion JavaScript Gantt Chart using custom task calendars.

## Example overview

The sample displays project tasks divided into six phases:

- Project Planning
- Design Phase
- Development Phase
- Testing Phase
- Deployment Phase
- Project Closure

Each task is assigned a calendar through the `CalendarId` field. The Gantt maps this field to `taskFields.calendarId` and applies the matching calendar from `calendarSettings.taskCalendars`.

## Custom calendars

The sample defines four task calendars:

| Calendar ID | Working days | Working time |
| --- | --- | --- |
| `standardWeek` | Monday to Friday | 8:00 AM to 4:00 PM |
| `fourDay` | Monday to Thursday | 8:00 AM to 4:00 PM |
| `thirdDay` | Monday to Wednesday | 8:00 AM to 4:00 PM |
| `oneDay` | Monday and Tuesday | 8:00 AM to 4:00 PM |

The project calendar also uses 8:00 AM to 4:00 PM as the default working time.

## Key configuration

The task data is bound using a self-referential hierarchy:

- `TaskID` maps to `taskFields.id`
- `TaskName` maps to `taskFields.name`
- `StartDate` maps to `taskFields.startDate`
- `Duration` maps to `taskFields.duration`
- `ParentID` maps to `taskFields.parentID`
- `CalendarId` maps to `taskFields.calendarId`

For example:

```javascript
taskFields: {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    parentID: 'ParentID',
    calendarId: 'CalendarId'
}
```

The task calendar is declared in `calendarSettings.taskCalendars` and assigned to a task by adding a matching `CalendarId` value:

```javascript
{
    TaskID: 2,
    TaskName: 'Requirement Analysis',
    StartDate: new Date('01/12/2026'),
    Duration: 5,
    ParentID: 1,
    CalendarId: 'fourDay'
}
```

## Run the sample

1. Open [gantt.html](gantt.html) in a browser.
2. The page loads the Syncfusion EJ2 Gantt script and theme from the CDN and adds the Gantt component to the `Gantt` element.
3. Tasks and task calendars are initialized from [gantt.js](gantt.js).

For best results, serve the folder through a local web server instead of opening the file directly.
