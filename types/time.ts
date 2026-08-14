export type TaskStatus = "Pending" | "Completed" | "Missed";

export interface Task {
    id: string;
    title: string;
    description?: string | null;
    start_time: string; // ISO 8601 format
    end_time: string;   // ISO 8601 format
    status: TaskStatus;
    is_exact_time: boolean;
    project_id?: string | null;
    routine_id?: string | null;
}

export interface FreeSlot {
    type: "FreeSlot";
    start_time: string; // ISO 8601 format
    end_time: string;   // ISO 8601 format
    duration_minutes: number;
}

// A discriminated union to handle the mixed array coming from the timeline endpoint
export type TimelineItem = 
    | ({ type: "Task" } & Task)
    | FreeSlot;

export interface TimelineResponse {
    total_tasks: number;
    completed_tasks: number;
    total_free_minutes: number;
}

export interface TimelineRequest {
    date: string;
    summery: TimelineResponse;
    timeline: TimelineItem[];
}
