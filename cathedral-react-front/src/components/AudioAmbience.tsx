import React, { useState, useRef } from 'react';
import './AudioAmbience.css';

const AudioAmbience: React.FC = () => {
    const [hasEntered, setHasEntered] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    const handleEnter = () => {
        if (audioRef.current) {
            audioRef.current.volume = 0.3; // Start soft
            audioRef.current.play().catch(e => console.log("Audio play failed:", e));
            setHasEntered(true);
        }
    };

    return (
        <>
            {/* Audio element is always present and stable in the DOM */}
            <audio ref={audioRef} loop>
                <source src="/assets/audio/cathedral-theme.mp3" type="audio/mpeg" />
            </audio>
            
            {/* Overlay sits on top and fades out */}
            <div className={`ambience-overlay ${hasEntered ? 'fade-out' : ''}`} style={{ pointerEvents: hasEntered ? 'none' : 'auto' }}>
                {!hasEntered && (
                    <button className="enter-button" onClick={handleEnter}>
                        Enter the Cathedral
                    </button>
                )}
            </div>
        </>
    );
};

export default AudioAmbience;
