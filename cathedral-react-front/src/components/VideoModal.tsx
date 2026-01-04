import React from 'react';
import type { Video } from '../services/VideoService';
import './VideoModal.css';

interface VideoModalProps {
    isOpen: boolean;
    onClose: () => void;
    videos: Video[];
    isLoading: boolean;
    courseTitle: string;
}

const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, videos, isLoading, courseTitle }) => {
    if (!isOpen) return null;

    return (
        <div className="video-modal-overlay" onClick={onClose}>
            <div className="video-modal-content" onClick={e => e.stopPropagation()}>
                <div className="video-modal-header">
                    <h3 className="gothic-title">Scrolls of {courseTitle}</h3>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>
                
                <div className="video-modal-body">
                    {isLoading && (
                        <div className="loading-container">
                            <div className="loading-spinner-small"></div>
                            <p>Unearthing ancient scrolls...</p>
                        </div>
                    )}

                    {!isLoading && videos.length === 0 && (
                        <div className="empty-state">
                            <p>No scrolls found in the archives for this text.</p>
                        </div>
                    )}

                    {!isLoading && videos.length > 0 && (
                        <div className="video-grid">
                            {videos.map(video => (
                                <a 
                                    key={video.videoId} 
                                    href={`https://www.youtube.com/watch?v=${video.videoId}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="video-card"
                                >
                                    <div className="thumbnail-wrapper">
                                        <img src={video.thumbnailUrl} alt={video.title} />
                                        <div className="play-overlay">▶</div>
                                    </div>
                                    <div className="video-info">
                                        <h4>{video.title}</h4>
                                        <p className="video-desc">{video.description.substring(0, 60)}...</p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VideoModal;
