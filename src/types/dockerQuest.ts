export type RankTitle = 
  | 'Intern'
  | 'Junior Engineer'
  | 'DevOps Engineer'
  | 'Senior Engineer'
  | 'Platform Engineer'
  | 'Cloud Architect'
  | 'Principal Engineer'
  | 'Legendary Container Master';

export type DistrictId = 
  | 'world-1'
  | 'world-2'
  | 'world-3'
  | 'world-4'
  | 'world-5'
  | 'world-6'
  | 'world-7'
  | 'world-8'
  | 'world-9'
  | 'world-10';

export interface ContainerState {
  id: string;
  name: string;
  image: string;
  status: 'running' | 'stopped' | 'created' | 'exited';
  ports?: string[];
  volumes?: string[];
  networks?: string[];
  env?: Record<string, string>;
  uptime?: string;
  memoryUsageMb?: number;
  cpuPercent?: number;
}

export interface ImageState {
  id: string;
  repository: string;
  tag: string;
  sizeMb: number;
  layers: string[];
  created: string;
}

export interface VolumeState {
  name: string;
  driver: string;
  scope: string;
  sizeMb: number;
  mountPath?: string;
  dataCount: number;
}

export interface NetworkState {
  id: string;
  name: string;
  driver: 'bridge' | 'host' | 'none' | 'overlay';
  containersAttached: string[];
}

export interface ComposeService {
  name: string;
  image: string;
  build?: string;
  ports?: string[];
  environment?: string[];
  volumes?: string[];
  dependsOn?: string[];
  status: 'running' | 'stopped' | 'error';
}

export interface BossBattle {
  id: string;
  name: string;
  title: string;
  description: string;
  maxHp: number;
  currentHp: number;
  avatar: string;
  attackPattern: string;
  weaknessHint: string;
  requiredCommands: string[];
  rewardXp: number;
  rewardCredits: number;
  rewardCosmeticId?: string;
}

export interface ProductionIncident {
  id: string;
  districtId: DistrictId;
  incidentNumber: number;
  title: string;
  subtitle: string;
  briefing: string;
  problemStatement: string;
  visualMetaphor: string;
  objectives: {
    id: string;
    description: string;
    completed: boolean;
  }[];
  initialTerminalHistory?: { text: string; type: 'input' | 'output' | 'error' | 'system' }[];
  hintTree: string[];
  solutionCommandHelp: string;
  rewardXp: number;
  rewardCredits: number;
  bossBattle?: BossBattle;
  isUnlocked?: boolean;
  isCompleted?: boolean;
}

export interface WorldDistrict {
  id: DistrictId;
  worldNumber: number;
  name: string;
  subtitle: string;
  iconName: string;
  description: string;
  conceptMetaphor: string;
  requiredRank: RankTitle;
  colorTheme: string;
  incidents: ProductionIncident[];
  isUnlocked: boolean;
  isCompleted: boolean;
}

export interface CosmeticItem {
  id: string;
  name: string;
  type: 'whale_skin' | 'terminal_theme' | 'drone_skin' | 'server_theme';
  description: string;
  icon: string;
  costCredits: number;
  unlocked: boolean;
  equipped?: boolean;
}

export interface PlayerStats {
  rank: RankTitle;
  xp: number;
  nextRankXp: number;
  cloudCredits: number;
  districtsUnlocked: number;
  incidentsCompleted: number;
  bossesDefeated: number;
  activeWhaleSkin: string;
  activeTerminalTheme: string;
  equippedCosmetics: string[];
  commandHistoryCount: number;
}
