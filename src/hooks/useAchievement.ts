import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import AchievementServices from "@/services/achievement.services"

export interface Achievement {
    _id?: string;
    id?: string;
    title?: string;
    certificateTitle?: string;
    slug?: string;
    issuer?: string;
    issueDate?: string;
    image?: string;
    certificateImage?: string;
    category?: string;
    description?: string;
    credentialDescription?: string;
    level?: string;
    label?: string;
    credentialLabel?: string;
    pinned?: boolean;
    status?: boolean;
    value?: number;
    tags?: string[];
    tagsAndSkills?: string[];
    url?: string;
}

export const useAchievements = () => {
    return useQuery<Achievement[]>({
        queryKey: ["achievements"],
        queryFn: async () => {
            const response = await AchievementServices.getAll()
            return response.data // returns the array of achievements
        },
    })
}

export const useAchievementById = (idOrSlug: string) => {
    const queryClient = useQueryClient();
    return useQuery<Achievement | null>({
        queryKey: ["achievement", idOrSlug],
        queryFn: async () => {
            try {
                const response = await AchievementServices.getById(idOrSlug);
                return response.data;
            } catch {
                // If ID fetch fails (e.g. because it's a slug instead of ObjectId)
                console.log("Fetching by ID failed, trying by slug...");
                try {
                    const res = await AchievementServices.getAll(100);
                    const found = res.data?.find((a: Achievement) => a.slug === idOrSlug || a._id === idOrSlug);
                    if (found) return found;
                } catch (fallbackErr) {
                    console.log("Fallback fetch also failed", fallbackErr);
                }
                // If not found in fallback, it simply doesn't exist
                return null;
            }
        },
        initialData: () => {
            const achievementsData = queryClient.getQueryData<Achievement[]>(["achievements"]);
            if (achievementsData) {
                const found = achievementsData.find((a: Achievement) => a.slug === idOrSlug || a._id === idOrSlug);
                if (found) return found;
            }
            return undefined;
        }
    });
}

export const useCreateAchievement = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (data: FormData) => {
            return await AchievementServices.create(data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["achievements"] });
        }
    });
};

export const useUpdateAchievement = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, data }: { id: string; data: FormData }) => {
            return await AchievementServices.update(id, data);
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ["achievements"] });
            queryClient.invalidateQueries({ queryKey: ["achievement", variables.id] });
        }
    });
};

export const useDeleteAchievement = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id: string) => {
            return await AchievementServices.delete(id);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["achievements"] });
        }
    });
};
