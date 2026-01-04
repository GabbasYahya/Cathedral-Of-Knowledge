import React, { useEffect, useState } from 'react';
import { getAllCourses } from '../services/CourseService';
import type { Course } from '../services/CourseService';
import { enrollInCourse } from '../services/InscriptionService';
import { searchVideos } from '../services/VideoService';
import type { Video } from '../services/VideoService';
import { getCurrentUser } from '../services/AuthService';
import { Link, useNavigate } from 'react-router-dom';
import ParticleBackground from './ParticleBackground';
import RitualModal from './RitualModal';
import VideoModal from './VideoModal';
import './CourseList.css';

const CourseList: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [enrollmentMessage, setEnrollmentMessage] = useState<string | null>(null);
    
    // Ritual Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [pendingCourse, setPendingCourse] = useState<{id: number, title: string} | null>(null);

    // Video state
    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
    const [currentCourseForVideo, setCurrentCourseForVideo] = useState<Course | null>(null);
    const [relatedVideos, setRelatedVideos] = useState<Video[]>([]);
    const [isLoadingVideos, setIsLoadingVideos] = useState(false);

    const navigate = useNavigate();
    const user = getCurrentUser();

    useEffect(() => {
        loadCourses();
    }, []);

    const loadCourses = async () => {
        try {
            setIsLoading(true);
            const data = await getAllCourses();
            setCourses(data);
        } catch (err) {
            console.error('Error loading courses', err);
            setError('Failed to load the sacred texts.');
        } finally {
            setIsLoading(false);
        }
    };

    const canCreateCourse = () => {
        return user && user.role === 'PROFESSOR';
    };

    const getLevelTitle = (level: string) => {
        switch(level.toUpperCase()) {
            case 'BEGINNER': return 'Initiate';
            case 'INTERMEDIATE': return 'Adept';
            case 'ADVANCED': return 'Scholar';
            case 'MASTER': return 'Illuminated Mind';
            default: return level;
        }
    };

    const initiateEnrollment = (courseId: number, courseTitle: string) => {
        if (!user) {
            navigate('/login');
            return;
        }
        if (user.role === 'PROFESSOR') {
            setEnrollmentMessage("Magisters cannot study as novices.");
            setTimeout(() => setEnrollmentMessage(null), 3000);
            return;
        }
        setPendingCourse({ id: courseId, title: courseTitle });
        setIsModalOpen(true);
    };

    const confirmEnrollment = async () => {
        if (!pendingCourse || !user) return;
        
        setIsModalOpen(false);
        try {
            console.log(`Attempting to enroll user ${user.id} in course ${pendingCourse.id}`);
            await enrollInCourse(user.id, pendingCourse.id);
            setEnrollmentMessage(`You have begun your study of "${pendingCourse.title}". Check your Grimoire.`);
            setTimeout(() => setEnrollmentMessage(null), 5000);
        } catch (err: any) {
            console.error('Enrollment failed', err);
            const msg = err.response?.data?.message || "The spirits denied your request. You may already be studying this text.";
            setEnrollmentMessage(msg);
            setTimeout(() => setEnrollmentMessage(null), 5000);
        } finally {
            setPendingCourse(null);
        }
    };

    const cancelEnrollment = () => {
        setIsModalOpen(false);
        setPendingCourse(null);
    };

    const openVideoModal = async (course: Course) => {
        setCurrentCourseForVideo(course);
        setIsVideoModalOpen(true);
        setRelatedVideos([]);
        setIsLoadingVideos(true);
        
        try {
            // Use keywords if available, else title
            const query = course.keywords || course.titre;
            const videos = await searchVideos(query);
            setRelatedVideos(videos);
        } catch (err) {
            console.error('Error loading videos', err);
        } finally {
            setIsLoadingVideos(false);
        }
    };

    const closeVideoModal = () => {
        setIsVideoModalOpen(false);
        setCurrentCourseForVideo(null);
        setRelatedVideos([]);
    };

    return (
        <div className="courses-container">
            <ParticleBackground />
            <div className="header-section">
                <h2 className="gothic-subtitle">The Scriptorium</h2>
                <p className="subtitle">Browse the sacred texts and teachings.</p>
                
                {canCreateCourse() && (
                    <Link to="/add" className="btn-primary create-btn">
                        Inscribe New Text
                    </Link>
                )}
            </div>

            <RitualModal 
                isOpen={isModalOpen}
                title="Begin Your Study"
                message={`You are about to open the seal of "${pendingCourse?.title}". This knowledge will become part of your journey. Proceed?`}
                confirmText="Break the Seal"
                cancelText="Withdraw"
                onConfirm={confirmEnrollment}
                onCancel={cancelEnrollment}
            />

            <VideoModal 
                isOpen={isVideoModalOpen}
                onClose={closeVideoModal}
                videos={relatedVideos}
                isLoading={isLoadingVideos}
                courseTitle={currentCourseForVideo?.titre || ''}
            />

            {enrollmentMessage && (
                <div className="success-message" style={{ 
                    backgroundColor: 'rgba(212, 175, 55, 0.2)', 
                    border: '1px solid var(--color-highlight)', 
                    padding: '1rem', 
                    marginBottom: '1rem', 
                    textAlign: 'center',
                    color: 'var(--color-highlight)'
                }}>
                    {enrollmentMessage}
                </div>
            )}

            {isLoading && (
                <div className="loading-spinner">
                    <p>Unrolling scrolls...</p>
                </div>
            )}

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {!isLoading && !error && (
                <div className="courses-grid">
                    {courses.map(course => (
                        <div className="course-card" key={course.id}>
                            <div className="card-header">
                                <h3>{course.titre}</h3>
                                <span className="badge">{getLevelTitle(course.niveau)}</span>
                            </div>
                            <div className="card-body">
                                <p>{course.description}</p>
                                <div className="course-meta">
                                    <span>{course.dureeHeures} hours</span>
                                    <span>Magister: {course.professeur?.nom}</span>
                                </div>
                                <div className="card-actions">
                                    <button 
                                        className="btn-primary full-width"
                                        onClick={() => initiateEnrollment(course.id!, course.titre)}
                                    >
                                        Begin Study
                                    </button>
                                    <button 
                                        className="btn-secondary full-width"
                                        style={{ marginTop: '0.5rem' }}
                                        onClick={() => openVideoModal(course)}
                                    >
                                        View Related Scrolls
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!isLoading && !error && courses.length === 0 && (
                <div className="empty-state">
                    <p>The scriptorium is currently empty. Return later, seeker.</p>
                </div>
            )}
        </div>
    );
};

export default CourseList;
