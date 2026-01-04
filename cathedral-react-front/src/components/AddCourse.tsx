import React, { useState, useEffect } from 'react';
import { createCourse } from '../services/CourseService';
import type { Course } from '../services/CourseService';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../services/AuthService';
import './AddCourse.css';

const AddCourse: React.FC = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    const [course, setCourse] = useState<Course>({
        titre: '',
        description: '',
        professeurId: 1, 
        dureeHeures: 0,
        niveau: 'BEGINNER',
        categorie: '',
        placesDisponibles: 0
    });

    useEffect(() => {
        const user = getCurrentUser();
        if (!user || user.role !== 'PROFESSOR') {
            navigate('/courses'); // Redirect unauthorized users
            return;
        }
        if (user && user.id) {
            setCourse(prev => ({ ...prev, professeurId: user.id }));
        }
    }, [navigate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const isNumberField = ['dureeHeures', 'placesDisponibles', 'professeurId'].includes(name);
        setCourse({ ...course, [name]: isNumberField ? Number(value) : value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        
        try {
            console.log('Sending course payload:', course);
            await createCourse(course);
            navigate('/courses');
        } catch (err: any) {
            console.error('Error creating course', err);
            const errorMessage = err.response?.data?.message || err.message || 'The spirits are displeased.';
            setError(`Failed to inscribe the new text: ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        navigate('/courses');
    };

    return (
        <div className="create-course-container">
            <div className="form-card">
                <h2 className="gothic-subtitle">Inscribe New Knowledge</h2>
                <p className="subtitle">Add a new text to the Scriptorium.</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="titre">Title of the Text</label>
                        <input 
                            type="text" 
                            id="titre" 
                            name="titre" 
                            className="form-control" 
                            placeholder="e.g. Alchemy 101"
                            value={course.titre}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea 
                            id="description" 
                            name="description" 
                            className="form-control" 
                            rows={4} 
                            placeholder="Describe the contents..."
                            value={course.description}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    <div className="form-group">
                        <label htmlFor="niveau">Mastery Level</label>
                        <select 
                            id="niveau" 
                            name="niveau" 
                            className="form-control"
                            value={course.niveau}
                            onChange={handleChange}
                        >
                            <option value="BEGINNER">Novice</option>
                            <option value="INTERMEDIATE">Adept</option>
                            <option value="ADVANCED">Master</option>
                        </select>
                    </div>

                    <div className="form-row">
                        <div className="form-group half">
                            <label htmlFor="dureeHeures">Duration (Hours)</label>
                            <input 
                                type="number" 
                                id="dureeHeures" 
                                name="dureeHeures" 
                                className="form-control"
                                value={course.dureeHeures}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group half">
                            <label htmlFor="placesDisponibles">Available Places</label>
                            <input 
                                type="number" 
                                id="placesDisponibles" 
                                name="placesDisponibles" 
                                className="form-control"
                                value={course.placesDisponibles}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="categorie">Category</label>
                        <input 
                            type="text" 
                            id="categorie" 
                            name="categorie" 
                            className="form-control" 
                            placeholder="e.g. Magic, History"
                            value={course.categorie}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <div className="actions">
                        <button type="button" onClick={handleCancel} className="btn-secondary">Discard</button>
                        <button type="submit" disabled={isLoading} className="btn-primary">
                            {isLoading ? 'Inscribing...' : 'Inscribe Course'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCourse;
