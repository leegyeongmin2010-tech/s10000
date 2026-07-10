import { create } from 'zustand'

export interface PhysicsState {
  // Vehicle state
  velocity: number
  acceleration: number
  speed: number
  rpm: number
  gear: number
  throttle: number
  brake: number
  steering: number
  
  // Forces
  dragForce: number
  downforceForce: number
  gForce: number
  
  // Aerodynamics
  dragCoefficient: number
  liftCoefficient: number
  rideHeight: number
  frontWingAngle: number
  rearWingAngle: number
  drsActive: boolean
  
  // Tires
  tireTemperature: [number, number, number, number]
  tirePressure: [number, number, number, number]
  tireWear: [number, number, number, number]
  slipAngle: [number, number, number, number]
  slipRatio: [number, number, number, number]
  
  // Engine
  engineTemperature: number
  turboBoost: number
  ersMode: 'OFF' | 'DEPLOY' | 'HARVEST'
  batteryLevel: number
  fuelLevel: number
  
  // Brakes
  brakeTemperature: number
  brakeFade: number
  
  // Simulation
  isSimulating: boolean
  lapTime: number
  sectorTime: number
  
  // Actions
  setVelocity: (velocity: number) => void
  setThrottle: (throttle: number) => void
  setBrake: (brake: number) => void
  setSteering: (steering: number) => void
  setGear: (gear: number) => void
  setDRSActive: (active: boolean) => void
  setFrontWingAngle: (angle: number) => void
  setRearWingAngle: (angle: number) => void
  setRideHeight: (height: number) => void
  toggleSimulation: () => void
  updatePhysics: (deltaTime: number) => void
  resetSimulation: () => void
}

const initialState = {
  velocity: 0,
  acceleration: 0,
  speed: 0,
  rpm: 0,
  gear: 1,
  throttle: 0,
  brake: 0,
  steering: 0,
  
  dragForce: 0,
  downforceForce: 0,
  gForce: 0,
  
  dragCoefficient: 0.75,
  liftCoefficient: 1.2,
  rideHeight: 0.15,
  frontWingAngle: 10,
  rearWingAngle: 20,
  drsActive: false,
  
  tireTemperature: [80, 80, 80, 80],
  tirePressure: [27.5, 27.5, 28.5, 28.5],
  tireWear: [100, 100, 100, 100],
  slipAngle: [0, 0, 0, 0],
  slipRatio: [0, 0, 0, 0],
  
  engineTemperature: 85,
  turboBoost: 1.0,
  ersMode: 'OFF' as const,
  batteryLevel: 100,
  fuelLevel: 100,
  
  brakeTemperature: 100,
  brakeFade: 0,
  
  isSimulating: false,
  lapTime: 0,
  sectorTime: 0,
}

export const usePhysicsStore = create<PhysicsState>((set) => ({
  ...initialState,
  
  setVelocity: (velocity) => set({ velocity }),
  setThrottle: (throttle) => set({ throttle: Math.max(0, Math.min(1, throttle)) }),
  setBrake: (brake) => set({ brake: Math.max(0, Math.min(1, brake)) }),
  setSteering: (steering) => set({ steering: Math.max(-1, Math.min(1, steering)) }),
  setGear: (gear) => set({ gear }),
  setDRSActive: (active) => set({ drsActive: active }),
  setFrontWingAngle: (angle) => set({ frontWingAngle: Math.max(5, Math.min(25, angle)) }),
  setRearWingAngle: (angle) => set({ rearWingAngle: Math.max(10, Math.min(35, angle)) }),
  setRideHeight: (height) => set({ rideHeight: Math.max(0.1, Math.min(0.3, height)) }),
  
  toggleSimulation: () => set((state) => ({ isSimulating: !state.isSimulating })),
  
  updatePhysics: (deltaTime: number) => {
    set((state) => {
      // Constants
      const AIR_DENSITY = 1.225
      const GRAVITY = 9.81
      const VEHICLE_MASS = 798
      const REFERENCE_AREA = 4.0
      const MAX_SPEED = 370 / 3.6 // Convert km/h to m/s
      
      // Calculate drag force: Fd = 0.5 * ρ * Cd * A * v²
      const dragForce = 0.5 * AIR_DENSITY * state.dragCoefficient * REFERENCE_AREA * (state.speed ** 2)
      
      // Calculate downforce: Fl = 0.5 * ρ * Cl * A * v²
      const downforceForce = 0.5 * AIR_DENSITY * state.liftCoefficient * REFERENCE_AREA * (state.speed ** 2)
      
      // Simple acceleration model
      let acceleration = 0
      if (state.throttle > 0 && state.speed < MAX_SPEED) {
        const engineForce = (state.throttle * 800 * 100) / VEHICLE_MASS // 800 HP
        acceleration = (engineForce - dragForce) / VEHICLE_MASS
      } else if (state.brake > 0) {
        acceleration = -(state.brake * GRAVITY * 2) // Max 2G deceleration
      }
      
      // Update velocity
      let newVelocity = state.velocity + acceleration * deltaTime
      newVelocity = Math.max(0, Math.min(MAX_SPEED, newVelocity))
      
      // RPM calculation (simplified)
      const gearRatios = [3.5, 2.5, 1.8, 1.4, 1.1, 0.9, 0.75, 0.6]
      const rpm = Math.min(15000, (newVelocity * gearRatios[state.gear - 1] * 60) / (Math.PI * 0.35))
      
      // G-Force calculation
      const gForce = acceleration / GRAVITY
      
      // Tire temperature increase (simplified)
      const tireHeating = Math.abs(state.slipRatio[0]) * 10 + Math.abs(state.slipAngle[0]) * 5
      const newTireTemp = Math.min(120, state.tireTemperature[0] + tireHeating * deltaTime * 0.1)
      
      // Engine temperature
      const engineHeating = state.throttle * 5
      const newEngineTemp = Math.min(120, state.engineTemperature + engineHeating * deltaTime * 0.1)
      
      // Fuel consumption
      const fuelConsumption = state.throttle * 0.5 * deltaTime
      const newFuelLevel = Math.max(0, state.fuelLevel - fuelConsumption * 0.01)
      
      // ERS battery management
      let newBatteryLevel = state.batteryLevel
      if (state.ersMode === 'DEPLOY') {
        newBatteryLevel = Math.max(0, state.batteryLevel - 10 * deltaTime)
      } else if (state.ersMode === 'HARVEST') {
        newBatteryLevel = Math.min(100, state.batteryLevel + 5 * deltaTime)
      }
      
      return {
        ...state,
        velocity: newVelocity,
        speed: newVelocity * 3.6, // Convert to km/h
        acceleration,
        rpm,
        dragForce,
        downforceForce,
        gForce,
        tireTemperature: [newTireTemp, newTireTemp, newTireTemp, newTireTemp],
        engineTemperature: newEngineTemp,
        fuelLevel: newFuelLevel,
        batteryLevel: newBatteryLevel,
        lapTime: state.lapTime + deltaTime,
        sectorTime: state.sectorTime + deltaTime,
      }
    })
  },
  
  resetSimulation: () => set(initialState),
}))
