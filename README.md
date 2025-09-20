# Dashboard Project

This is my React dashboard project where I learned how to build a simple widget management system.

## What this project does

- You can add and delete widgets
- Search through widgets
- Organize widgets in different categories
- Data saves in browser storage
- Has some basic charts

## How to run

1. Download the project
2. Open terminal in project folder
3. Run: `npm install`
4. Run: `npm start`
5. Open http://localhost:3000 in browser

## Project files

```
src/
├── components/
│   ├── Category.js          # Shows category sections
│   ├── Widget.js           # Shows individual widgets
│   ├── AddWidgetModal.js   # Popup to add widgets
│   ├── AddWidgetForm.js    # Form to create widgets
│   └── Modal.js            # Reusable popup component
├── data/
│   └── initialdata.json    # Starting data
├── App.js                  # Main app file
├── App.css                 # All the styles
└── index.js                # Entry point
```

## How to use

1. **View widgets**: Dashboard shows categories with widgets
2. **Add widget**: Click "Add Widget" button
3. **Search**: Type in search box to find widgets
4. **Delete**: Click ❌ on any widget to remove it
5. **Reset**: Click "Reset" to start over

## What I learned

- React hooks (useState, useEffect)
- Component props
- Event handling
- Local storage
- CSS Grid
- SVG charts

## Technologies used

- React
- JavaScript
- CSS
- Local Storage

## Notes

- Made with Create React App
- Uses functional components
- Simple state management
- Basic responsive design
