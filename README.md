# F1 Physics Simulator 🏎️

A professional-grade Formula 1 physics simulator built entirely in the browser using React, Three.js, and Rapier physics.

## Features

### Physics Engine
- **Real-world F1 aerodynamics** calculations
- Drag force (Fd = 0.5 × ρ × Cd × A × v²)
- Downforce calculations with dynamic Cd/Cl coefficients
- Tire model with temperature, pressure, wear tracking
- Weight transfer and G-force calculations
- Engine simulation (hybrid V6 turbo, 800 HP)
- ERS system with battery management
- Brake temperature and fade simulation

### Graphics & Rendering
- **Three.js** powered 3D rendering
- Professional telemetry dashboard
- Multiple camera views (cockpit, chase, TV, drone)
- Real-time telemetry visualization
- HDR and advanced materials
- Realistic track environment

### UI/UX
- **Glassmorphism** design aesthetic
- Dark theme optimized for racing
- Apple Vision Pro-style components
- Smooth Framer Motion animations
- Real-time data visualization with Recharts
- Professional Formula 1 telemetry layout

### Telemetry & Analysis
- Live speed, RPM, and gear display
- Tire temperature and pressure monitoring
- Engine and brake temperature tracking
- G-force visualization
- Drag and downforce readings
- Battery and fuel level indicators
- Lap time tracking
- Data export capabilities (CSV)

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **Rapier Physics** - Physics engine
- **Zustand** - State management
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **TailwindCSS** - Styling

## Project Structure

```
src/
├── components/          # React components
│   ├── Simulator.tsx    # Main simulation loop
│   ├── Vehicle.tsx      # F1 car model
│   ├── Track.tsx        # Circuit layout
│   ├── Environment.tsx   # Scene environment
│   ├── Dashboard/       # HUD components
│   │   ├── Dashboard.tsx
│   │   ├── SpeedGauge.tsx
│   │   ├── RPMGauge.tsx
│   │   └── TelemetryDisplay.tsx
│   └── Telemetry/       # Telemetry system
│       └── TelemetryPanel.tsx
├── store/               # Zustand state
│   └── physicsStore.ts  # Physics state management
├── physics/             # Physics calculations (coming)
├── App.tsx              # Root component
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

## Usage

1. Click **START** to begin the simulation
2. Use the telemetry dashboard to monitor real-time data
3. Adjust vehicle setup (aerodynamics, suspension, etc.)
4. Monitor tire temperatures and brake conditions
5. Track lap times and performance metrics

## Planned Features

- [ ] Complete Pacejka tire model implementation
- [ ] AI opponent vehicles with racing line optimization
- [ ] Advanced weather system (rain, wind, temperature)
- [ ] Pit lane with strategy planning
- [ ] DRS detection zones on track
- [ ] Advanced suspension modeling
- [ ] Engine turbo and ERS deployment strategies
- [ ] Multi-lap race simulations
- [ ] Data comparison between laps
- [ ] Physics explanation mode
- [ ] Custom track editor
- [ ] VR support

## Performance

Optimized for 60 FPS on modern hardware:
- Efficient physics calculations
- Optimized Three.js rendering
- Memoized React components
- Hardware-accelerated CSS

## License

MIT

## Contributing

Feel free to submit issues and enhancement requests!
