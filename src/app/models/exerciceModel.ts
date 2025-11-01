export interface exerciceModel {
  id: string;
  name: string;
  targetReps: number;
  targetSets: number;
  lastWeight: number;
  lastReps: number;
  category: 'Upper' | 'Lower' | 'Core';
  isCompleted: boolean;
}
