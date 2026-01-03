import { RecordingStateEnum } from '@/enums/recording-state.enum';
import { Audio } from 'expo-av';

export default interface AudioRecordingStateDto {
  recording?: Audio.RecordingObject;
  canRecord?: boolean;
  durationMillis?: number;
  isDoneRecording?: boolean;
  isRecording?: boolean;
  recordedUri?: string | null;
  sound?: Audio.Sound | null;
  soundPlayStatus?: RecordingStateEnum;
}

export interface RecordingInMemoryDto {
  id: string;
  name: string;
  path: string;
  dbId?: string;
}
