export interface Lesson {
  id: string;
  title: string;
  content: string;
  task?: string;
  flavorContent?: any;
  cloudContent?: any;
  demoType?: 'terminal' | 'cloud-console' | 'code-editor' | string;
  demoConfig?: any;
  commands?: any[];
  [key: string]: any;
}

export interface CourseContent {
  courseId: string;
  lessons: Lesson[];
}

export interface LabStep {
  id: string;
  title: string;
  instruction: string;
  summary?: string;
  whyNeeded?: string;
  pillarConnection?: string;
  repository?: any;
  detailedSteps?: any[];
  commands?: any[];
  hint?: string;
  command?: string;
  feedback?: string;
  checkCommand?: string;
  expectedOutput?: string;
  languageInstructions?: any;
  [key: string]: any;
}

export interface LabContent {
  projectId: string;
  environment: 'linux' | 'azure' | 'kubernetes' | 'aks' | 'eks' | string;
  description?: string;
  objective?: string;
  missionNumber?: number;
  totalMissions?: number;
  xpReward?: number;
  questTheme?: any;
  steps: LabStep[];
  [key: string]: any;
}

export type LinuxFlavor = 'ubuntu' | 'centos' | 'alpine' | 'rhel';
export type CloudProvider = 'azure';
