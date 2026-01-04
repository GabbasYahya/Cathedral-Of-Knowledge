import axios from 'axios';

const API_URL = 'http://localhost:8080/api/inscriptions';

export interface Inscription {
    id?: number;
    etudiantId: number;
    coursId: number;
    dateInscription?: string;
    status?: string;
}

export const enrollInCourse = async (etudiantId: number, coursId: number) => {
    const response = await axios.post<Inscription>(API_URL, {
        etudiantId,
        coursId
    });
    return response.data;
};

export const getStudentInscriptions = async (etudiantId: number) => {
    const response = await axios.get<Inscription[]>(`${API_URL}/etudiant/${etudiantId}`);
    return response.data;
};
