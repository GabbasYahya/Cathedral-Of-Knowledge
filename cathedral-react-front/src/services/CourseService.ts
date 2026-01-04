import axios from 'axios';

const API_URL = 'http://localhost:8080/api/cours';

export interface Course {
    id?: number;
    titre: string;
    description: string;
    professeurId?: number;
    professeur?: any;
    dureeHeures: number;
    niveau: string;
    categorie: string;
    placesDisponibles: number;
    keywords?: string;
}

export const getAllCourses = async () => {
    const response = await axios.get<Course[]>(API_URL);
    return response.data;
};

export const createCourse = async (course: Course) => {
    const response = await axios.post<Course>(API_URL, course);
    return response.data;
};

export const getCourseById = async (id: number) => {
    const response = await axios.get<Course>(`${API_URL}/${id}`);
    return response.data;
};
