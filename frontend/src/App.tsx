import { useState, useEffect, useRef } from 'react';
import { api, Want } from './api';
import './App.css';

// Check if browser supports Web Speech API
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

function App() {
  const [wants, setWants] = useState<Want[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    loadWants();

    // Initialize speech recognition
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const current = event.resultIndex;
        const transcriptText = event.results[current][0].transcript;
        setTranscript(transcriptText);

        // If result is final, save it
        if (event.results[current].isFinal) {
          handleSaveWant(transcriptText);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setError(`Speech recognition error: ${event.error}`);
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }
  }, []);

  const loadWants = async () => {
    try {
      setLoading(true);
      const data = await api.getWants();
      setWants(data);
      setError(null);
    } catch (err) {
      setError('Failed to load wants');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveWant = async (phrase: string) => {
    if (!phrase.trim()) return;

    try {
      await api.addWant(phrase);
      await loadWants();
      setTranscript('');
      setError(null);
    } catch (err) {
      setError('Failed to save want');
      console.error(err);
    }
  };

  const handleMouseDown = () => {
    if (!SpeechRecognition) {
      setError('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
      return;
    }

    setTranscript('');
    setError(null);
    setIsRecording(true);
    recognitionRef.current?.start();
  };

  const handleMouseUp = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.deleteWant(id);
      await loadWants();
      setError(null);
    } catch (err) {
      setError('Failed to delete want');
      console.error(err);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>What Do You Want?</h1>
        <p className="subtitle">Press and hold the button to speak</p>
      </header>

      <main className="main">
        <div className="record-section">
          <button
            className={`record-button ${isRecording ? 'recording' : ''}`}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onTouchStart={handleMouseDown}
            onTouchEnd={handleMouseUp}
          >
            <span className="mic-icon">{isRecording ? '🎤' : '🎙️'}</span>
            <span className="button-text">
              {isRecording ? 'Listening...' : 'Hold to Speak'}
            </span>
          </button>

          {transcript && (
            <div className="transcript">
              <p><strong>Heard:</strong> "{transcript}"</p>
            </div>
          )}

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
        </div>

        <div className="wants-section">
          <h2>Your Wants</h2>

          {loading ? (
            <p className="loading">Loading...</p>
          ) : wants.length === 0 ? (
            <p className="empty-state">No wants recorded yet. Press the button and speak!</p>
          ) : (
            <div className="wants-list">
              {wants.map((want) => (
                <div key={want.id} className="want-card">
                  <div className="want-content">
                    <div className="want-phrase">{want.phrase}</div>
                    <div className="want-meta">
                      <span className="want-count">Said {want.count} time{want.count !== 1 ? 's' : ''}</span>
                      <span className="want-date">
                        Last: {new Date(want.last_said_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <button
                    className="delete-button"
                    onClick={() => handleDelete(want.id)}
                    title="Delete this want"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>Powered by Web Speech API</p>
      </footer>
    </div>
  );
}

export default App;
