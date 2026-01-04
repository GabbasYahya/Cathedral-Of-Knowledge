import axios from 'axios';

const API_URL = 'http://localhost:8080/api/videos';

export interface Video {
    videoId: string;
    title: string;
    description: string;
    thumbnailUrl: string;
}

export const searchVideos = async (query: string) => {
    const response = await axios.get<Video[]>(`${API_URL}/search`, {
        params: { query }
    });
    return response.data;
};
