export interface exerciceModel {
  id: string;
  name: string;
  targetReps: number;
  targetSets: number;
  lastWeight: number;
  category: 'Upper' | 'Lower' | 'Core';
  isCompleted: boolean;
}
