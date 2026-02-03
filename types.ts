
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface NavLink {
  label: string;
  path: string;
  locked: boolean;
}
