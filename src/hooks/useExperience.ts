import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import ExperienceServices from "../services/experience.services"

export interface ExperienceItem {
    _id?: string
    position: string
    companyName: string
    type: string
    location?: string
    period: string
    summary: string
    content?: string
    responsibilities?: string[]
    icon?: string
    current?: boolean
    sort?: number
    startDate?: string | Date
    endDate?: string | Date
}

export interface ExperienceMilestoneItem extends ExperienceItem {
    id: string | number
    icon: string
    active: boolean
}

/**
 * Converts experience records into QuantumJourneyTimeline milestone items.
 */
export function toExperienceMilestones(experiences: ExperienceItem[]): ExperienceMilestoneItem[] {
    return experiences.map((exp, index) => ({
        ...exp,
        id: exp._id || index,
        icon: exp.icon || 'ph:briefcase-bold',
        active: Boolean(exp.current),
    }))
}

const formatDate = (dateString?: string | Date) => {
    if (!dateString) return "Present"
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export const useExperience = () => {
    return useQuery<ExperienceItem[]>({
        queryKey: ["experience"],
        queryFn: async () => {
            const response = await ExperienceServices.getAll();

            if (Array.isArray(response.data)) {
                const items = response.data as ExperienceItem[];
                return items
                    .filter((exp): exp is ExperienceItem & { sort: number } => typeof exp.sort === 'number' && exp.sort > 0)
                    .sort((a, b) => a.sort - b.sort)
                    .map((exp) => ({
                        ...exp,
                        period: `${formatDate(exp.startDate)} - ${exp.current ? 'Present' : formatDate(exp.endDate)}`
                    }));
            }

            return [];
        },
    });
}

export const useCreateExperience = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (data: Record<string, unknown>) => {
            const response = await ExperienceServices.create(data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["experience"] });
        }
    });
}

export const useUpdateExperience = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, data }: { id: string, data: Record<string, unknown> }) => {
            const response = await ExperienceServices.update(id, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["experience"] });
        }
    });
}

export const useDeleteExperience = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id: string) => {
            const response = await ExperienceServices.delete(id);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["experience"] });
        }
    });
}