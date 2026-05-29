# Koinx Tax Harvesting App

A React-based web application designed to help cryptocurrency investors optimize their tax strategies through capital gains harvesting. This tool calculates and visualizes short-term and long-term capital gains/losses, allowing users to select specific assets for tax harvesting strategies.

## Features

- **Capital Gains Analysis**: Displays pre-harvest and post-harvest capital gains calculations
- **Holdings Management**: View and manage cryptocurrency holdings with detailed gain/loss information
- **Tax Harvesting Selection**: Select specific assets to harvest for tax optimization
- **Pagination**: Navigate through holdings with smooth pagination controls
- **Real-time Calculations**: Dynamically recalculate capital gains based on selected assets
- **Responsive Design**: Fully responsive UI that works on desktop, tablet, and mobile devices
- **Disclaimer & Education**: Educational disclaimers to inform users about tax implications
- **Loading States**: User-friendly loading indicators during data fetching

## Tech Stack

- **Frontend Framework**: React 19.2.6
- **UI Library**: Material-UI (MUI)
- **Styling**: CSS with responsive design
- **Icons**: React Icons, MUI Icons
- **Animations**: React Confetti for celebratory effects
- **Build Tool**: Create React App with react-scripts 5.0.1

## Project Structure

```
src/
├── App.js              # Main application component
├── App.css             # Application styling
├── index.js            # React entry point
├── index.css           # Global styles
├── api/
│   ├── CapitalGainsAPI.js    # Capital gains data API
│   └── HoldingsAPI.js        # Holdings data API
├── public/             # Static files
└── build/              # Production build (generated)
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd KionxTaxHarvestingApp
   ```

2. Install dependencies:
   ```
   npm install
   ```

## Available Scripts

### `npm start`

Runs the app in development mode.
- Open [http://localhost:3000](http://localhost:3000) to view it in your browser
- The page will reload when you make changes
- Lint errors will appear in the console

### `npm run build`

Builds the app for production to the `build` folder.
- Correctly bundles React in production mode
- Optimizes the build for best performance
- The build is minified and filenames include hashes
- Ready for deployment

### `npm test`

Launches the test runner in interactive watch mode.
- See [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information

### `npm run eject`

**Note: this is a one-way operation. Once you eject, you can't go back!**

Exposes all configuration files and dependencies if you need full customization.

## How to Use

1. **View Capital Gains**: The app displays your current capital gains split into:
   - Short-Term Capital Gains (STCG)
   - Long-Term Capital Gains (LTCG)
   - Each with profits and losses

2. **Select Holdings**: Browse your cryptocurrency holdings with pagination
   - Check assets you wish to harvest
   - The app recalculates effective capital gains in real-time

3. **Compare Results**: View side-by-side comparison of:
   - Pre-harvest scenario (current state)
   - Post-harvest scenario (after selected assets are sold)

4. **Tax Planning**: Use the calculations to make informed decisions about which assets to harvest for tax optimization

## API Integration

The application integrates with two main APIs:
- **CapitalGainsAPI**: Retrieves capital gains and losses data
- **HoldingsAPI**: Retrieves cryptocurrency holdings data

## Responsive Design

The application includes responsive breakpoints for:
- Desktop (>1024px): Side-by-side card layout
- Tablet (768px-1024px): 50% width cards
- Mobile (<768px): Full-width stacked layout

## Dependencies

See `package.json` for a complete list. Key dependencies include:
- React & React-DOM
- Material-UI components and icons
- React Icons
- Emotion (styling)
- React Confetti

## Disclaimer

This application is for informational purposes only. Users should consult with a tax professional before making any tax-related decisions based on this tool's calculations.

## Learn More

- [React Documentation](https://reactjs.org/)
- [Material-UI Documentation](https://mui.com/)
- [Create React App Documentation](https://facebook.github.io/create-react-app/docs/getting-started)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
