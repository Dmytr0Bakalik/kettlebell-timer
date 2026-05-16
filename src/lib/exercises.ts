export interface Exercise {
  id: number;
  name: string;
  shortName: string;
  image: string;
  description: string;
  muscles: string;
}

export const EXERCISES: Exercise[] = [
  {
    id: 1,
    name: 'Kettlebell Swings',
    shortName: 'KB Swings',
    image: '/images/ex1.jpg',
    description: 'Drive hips forward explosively from the floor',
    muscles: 'Glutes · Hamstrings · Core',
  },
  {
    id: 2,
    name: 'Clean & Press',
    shortName: 'Clean & Press',
    image: '/images/ex2.jpg',
    description: 'Clean to shoulder, then press overhead',
    muscles: 'Shoulders · Traps · Triceps',
  },
  {
    id: 3,
    name: 'Push-up KB Drag',
    shortName: 'KB Drag',
    image: '/images/ex3.jpg',
    description: 'Push-up then drag kettlebell under body',
    muscles: 'Chest · Core · Lats',
  },
  {
    id: 4,
    name: 'Around the World',
    shortName: 'Around World',
    image: '/images/ex4.jpg',
    description: 'Orbit kettlebell around your body',
    muscles: 'Core · Shoulders · Grip',
  },
  {
    id: 5,
    name: 'Goblet Squats',
    shortName: 'Goblet Squat',
    image: '/images/ex5.jpg',
    description: 'Hold at chest, squat deep with control',
    muscles: 'Quads · Glutes · Core',
  },
];

export interface TimerConfig {
  rounds: number;
  workTime: number;
  restTime: number;
  warningTime: number;
  noVocalCues: boolean;
  louderRoundChange: boolean;
}

export const DEFAULT_CONFIG: TimerConfig = {
  rounds: 25,   // 1 round = 1 exercise interval
  workTime: 40, // 10s – 300s (5min)
  restTime: 20, // 10s – 120s (2min)
  warningTime: 10,
  noVocalCues: false,
  louderRoundChange: true,
};

export function getTotalTime(config: TimerConfig): number {
  // rounds IS the total number of intervals (1 round = 1 exercise interval)
  return config.rounds * config.workTime + (config.rounds - 1) * config.restTime;
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export type Phase = 'work' | 'rest' | 'complete';

export interface TimerState {
  phase: Phase;
  intervalIndex: number;
  exerciseIndex: number;
  circuitNumber: number;
  timeRemaining: number;
  totalIntervals: number;
}

export function calculateTimerState(elapsedMs: number, config: TimerConfig): TimerState {
  // rounds = total number of individual intervals (1 round = 1 exercise)
  const totalIntervals = config.rounds;
  const { workTime, restTime } = config;
  let remaining = elapsedMs / 1000;

  for (let i = 0; i < totalIntervals; i++) {
    const isLast = i === totalIntervals - 1;
    if (remaining < workTime) {
      return {
        phase: 'work',
        intervalIndex: i,
        exerciseIndex: i % EXERCISES.length,
        circuitNumber: Math.floor(i / EXERCISES.length) + 1,
        timeRemaining: workTime - remaining,
        totalIntervals,
      };
    }
    remaining -= workTime;
    if (!isLast) {
      if (remaining < restTime) {
        return {
          phase: 'rest',
          intervalIndex: i,
          exerciseIndex: i % EXERCISES.length,
          circuitNumber: Math.floor(i / EXERCISES.length) + 1,
          timeRemaining: restTime - remaining,
          totalIntervals,
        };
      }
      remaining -= restTime;
    }
  }

  return {
    phase: 'complete',
    intervalIndex: totalIntervals - 1,
    exerciseIndex: (totalIntervals - 1) % EXERCISES.length,
    circuitNumber: Math.floor((totalIntervals - 1) / EXERCISES.length) + 1,
    timeRemaining: 0,
    totalIntervals,
  };
}
