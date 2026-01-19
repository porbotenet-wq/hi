export interface Project {
  id: string;
  name: string;
  address?: string;
}

export interface Zone {
  id: string;
  project_id: string;
  name: string;
}

export interface Contractor {
  id: string;
  name: string;
  discipline_rating: number;
}

export interface WorkItem {
  id: string;
  project_id: string;
  zone_id: string;
  contractor_id: string;
  work_type_name: string;
  planned_volume: number;
  unit: string;
  start_date: string;
  end_date: string;
  status: string;
}

export interface DailyReport {
  id: string;
  work_item_id: string;
  date: string;
  volume: number;
  photo_url?: string;
  comment?: string;
  created_at: string;
}

export interface Analysis {
  planned_cumulative: number;
  actual_cumulative: number;
  deviation_volume: number;
  deviation_percent: number;
  status: "Ahead" | "Behind";
  completion_percent: number;
}
