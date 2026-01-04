import React, { useEffect, useState } from 'react';
import { getCurrentUser } from '../services/AuthService';
import { getStudentInscriptions } from '../services/InscriptionService';
import { getAllCourses } from '../services/CourseService';
import type { Course } from '../services/CourseService';
import { Link } from 'react-router-dom';
import './Profile.css';

const Profile: React.FC = () => {
    const [user, setUser] = useState<any>(null);
    const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
    const [taughtCourses, setTaughtCourses] = useState<Course[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const currentUser = getCurrentUser();
        if (currentUser) {
            setUser(currentUser);
            loadProfileData(currentUser);
        } else {
            setIsLoading(false);
        }
    }, []);

    const loadProfileData = async (currentUser: any) => {
        try {
            if (currentUser.role === 'STUDENT') {
                // Load enrollments
                const inscriptions = await getStudentInscriptions(currentUser.id);
                console.log('Fetched inscriptions:', inscriptions);
                
                const allCourses = await getAllCourses();
                // Filter courses where the ID matches the coursId in inscriptions
                const studentCourses = allCourses.filter(c => 
                    inscriptions.some((i: any) => Number(i.coursId) === Number(c.id))
                );
                console.log('Matched courses:', studentCourses);
                setEnrolledCourses(studentCourses);
            } else if (currentUser.role === 'PROFESSOR') {
                // Load taught courses
                const allCourses = await getAllCourses();
                // Filter by professor ID (assuming we have it in the course or can match it)
                // Note: The backend Course entity has 'professeur' object. We need to match the ID.
                // The current user ID should match the professor's User ID.
                // Since we updated the backend to link Prof to User, we can filter.
                // However, the frontend Course interface might need checking.
                const myCourses = allCourses.filter(c => c.professeur?.userId === currentUser.id || c.professeurId === currentUser.id);
                setTaughtCourses(myCourses);
            }
        } catch (error) {
            console.error("Failed to load profile data", error);
        } finally {
            setIsLoading(false);
        }
    };

    if (!user) {
        return <div className="profile-container"><p>Please initiate yourself to view your Grimoire.</p></div>;
    }

    if (user.role === 'PROFESSOR') {
        return (
            <div className="profile-container">
                <div className="grimoire-card professor-card">
                    <h2 className="gothic-subtitle">Magister's Study</h2>
                    <div className="profile-header">
                        <div className="avatar-circle">{user.username.charAt(0).toUpperCase()}</div>
                        <div>
                            <h3>{user.firstName} {user.lastName}</h3>
                            <span className="badge professor-badge">Magister</span>
                        </div>
                    </div>
                    
                    <div className="dashboard-section">
                        <div className="section-header">
                            <h3>My Teachings</h3>
                            <Link to="/add" className="btn-primary btn-sm">Inscribe New</Link>
                        </div>
                        
                        {isLoading ? <p>Loading scrolls...</p> : (
                            <div className="course-list-compact">
                                {taughtCourses.length > 0 ? (
                                    taughtCourses.map(course => (
                                        <div key={course.id} className="course-item-compact">
                                            <span className="course-title">{course.titre}</span>
                                            <span className="course-students">{course.placesDisponibles} seats left</span>
                                        </div>
                                    ))
                                ) : (
                                    <p>You have not inscribed any texts yet.</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="profile-container">
            <div className="grimoire-card">
                <h2 className="gothic-subtitle">Your Grimoire</h2>
                <div className="profile-details">
                    <div className="detail-row">
                        <span className="label">True Name:</span>
                        <span className="value">{user.username}</span>
                    </div>
                    <div className="detail-row">
                        <span className="label">Role:</span>
                        <span className="value badge">{user.role}</span>
                    </div>
                    <div className="detail-row">
                        <span className="label">Knowledge Points:</span>
                        <span className="value points">{enrolledCourses.length * 10} KP</span>
                    </div>
                    <div className="detail-row">
                        <span className="label">Rank:</span>
                        <span className="value rank">{enrolledCourses.length > 2 ? 'Adept' : 'Novice'}</span>
                    </div>
                </div>

                <div className="enrolled-section">
                    <h3>Active Studies</h3>
                    {isLoading ? <p>Consulting the archives...</p> : (
                        <div className="enrolled-list">
                            {enrolledCourses.length > 0 ? (
                                enrolledCourses.map(course => (
                                    <div key={course.id} className="enrolled-item">
                                        <span className="course-title">{course.titre}</span>
                                        <span className="status-badge">In Progress</span>
                                    </div>
                                ))
                            ) : (
                                <p>You are not studying any texts. Visit the Scriptorium.</p>
                            )}
                        </div>
                    )}
                </div>

                <div className="achievements-section">
                    <h3>Achievements</h3>
                    <div className="achievements-grid">
                        <div className={`achievement ${enrolledCourses.length > 0 ? '' : 'locked'}`}>
                            <span className="icon">📜</span>
                            <span>First Scroll</span>
                        </div>
                        <div className="achievement locked">
                            <span className="icon">🕯️</span>
                            <span>Night Scholar</span>
                        </div>
                        <div className="achievement locked">
                            <span className="icon">🔮</span>
                            <span>Arcane Master</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
