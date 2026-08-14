import AxiosInstance from "../lib/axios";
import { TimelineResponse, TaskStatus } from "../types/time";

export const timeService = {
    /**
     * Fetches the full timeline (Tasks + Free Slots) for a specific date
     * @param date Format: YYYY-MM-DD
     * @param offset Timezone offset in minutes from UTC
     */
    getDailyTimeline: async (date: string, offset: number): Promise<TimelineResponse> => {
        const response = await AxiosInstance.get(`/api/time/timeline/${date}?offset=${offset}`);
        return response.data;
    },

    /**
     * Updates the status of a specific task
     */
    updateTaskStatus: async (taskId: string, status: TaskStatus): Promise<void> => {
        await AxiosInstance.patch(`/api/time/tasks/${taskId}/status`, { status });
    }
}