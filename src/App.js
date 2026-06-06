import React, { useState, useEffect } from 'react';
import './App.css';

const questions = [
  {
    id: 1,
    category: 'Tarih',
    question: 'Osmanlı İmparatorluğu hangi yıl kurulmuştur?',
    options: ['1299', '1453', '1683', '1922'],
    correctAnswer: 0,
    explanation: '1299 yılında Osman Bey tarafından kurulmuştur.'
  },
  {
    id: 2,
    category: 'Tarih',
    question: 'Ankara Savaşı hangi yıl gerçekleşmiştir?',
    options: ['1361', '1453', '1402', '1571'],
    correctAnswer: 2,
    explanation: '1402 yılında Timur\'un Osmanlılar\'ı yendiği savaş.'
  },
  {
    id: 3,
    category: 'Tarih',
    question: 'Türkiye Cumhuriyeti hangi yıl kurulmuştur?',
    options: ['1920', '1922', '1923', '1925'],
    correctAnswer: 2,
    explanation: '29 Ekim 1923 yılında Ankara\'da kurulmuştur.'
  },
  {
    id: 4,
    category: 'Coğrafya',
    question: 'Türkiye\'nin en yüksek dağı hangisidir?',
    options: ['Kackar Dağları', 'Ararat Dağı', 'Erciyes Dağı', 'Akdağ'],
    correctAnswer: 1,
    explanation: 'Ararat Dağı (Mt. Ağrı) 5137 metre yüksekliğindedir.'
  },
  {
    id: 5,
    category: 'Coğrafya',
    question: 'Türkiye kaç coğrafî bölgeye ayrılır?',
    options: ['5', '6', '7', '8'],
    correctAnswer: 2,
    explanation: 'Marmara, Ege, Akdeniz, İç Anadolu, Karadeniz, Doğu Anadolu ve Güneydoğu Anadolu.'
  },
  {
    id: 6,
    category: 'Tarih',
    question: 'Fatih Sultan Mehmed İstanbul\'u hangi yıl fethetmiştir?',
    options: ['1402', '1429', '1453', '1481'],
    correctAnswer: 2,
    explanation: '29 Mayıs 1453 yılında İstanbul fethedilmiştir.'
  },
  {
    id: 7,
    category: 'Coğrafya',
    question: 'Türkiye\'nin başkenti neresidir?',
    options: ['İstanbul', 'Ankara', 'İzmir', 'Bursa'],
    correctAnswer: 1,
    explanation: 'Ankara 1923 yılından bu yana Türkiye\'nin başkentidir.'
  },
  {
    id: 8,
    category: 'Tarih',
    question: 'Kanuni Sultan Süleyman kaç yıl padişah olmuştur?',
    options: ['40', '46', '50', '52'],
    correctAnswer: 1,
    explanation: '1520-1566 yılları arasında 46 yıl padişah olmuştur.'
  },
  {
    id: 9,
    category: 'Coğrafya',
    question: 'Türkiye kaç ülkeyle sınırı paylaşır?',
    options: ['6', '7', '8', '9'],
    correctAnswer: 2,
    explanation: 'Yunanistan, Bulgaristan, Gürcistan, Ermenistan, Azerbaycan, İran, Irak ve Suriye.'
  },
  {
    id: 10,
    category: 'Tarih',
    question: 'Sakarya Savaşı hangi yıl gerçekleşmiştir?',
    options: ['1919', '1921', '1923', '1925'],
    correctAnswer: 1,
    explanation: '23 Ağustos 1921 yılında Yunanlılara karşı kazanılan önemli bir savaş.'
  }
];

function App() {
  const [gameState, setGameState] = useState('start'); // start, quiz, results
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [totalTime, setTotalTime] = useState(600); // 10 dakika
  const [timeLeft, setTimeLeft] = useState(600);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [categoryScores, setCategoryScores] = useState({
    'Tarih': 0,
    'Coğrafya': 0
  });

  useEffect(() => {
    let timer;
    if (gameState === 'quiz' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameState === 'quiz') {
      setGameState('results');
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const handleStartGame = () => {
    setGameState('quiz');
    setCurrentQuestionIndex(0);
    setScore(0);
    setTimeLeft(totalTime);
    setSelectedAnswer(null);
    setAnswered(false);
    setAnswers([]);
    setCategoryScores({ 'Tarih': 0, 'Coğrafya': 0 });
  };

  const handleAnswerClick = (index) => {
    if (!answered) {
      setSelectedAnswer(index);
      setAnswered(true);

      const currentQuestion = questions[currentQuestionIndex];
      const isCorrect = index === currentQuestion.correctAnswer;
      
      if (isCorrect) {
        setScore(score + 10);
        setCategoryScores(prev => ({
          ...prev,
          [currentQuestion.category]: prev[currentQuestion.category] + 10
        }));
      }

      setAnswers([...answers, {
        questionId: currentQuestion.id,
        selected: index,
        correct: currentQuestion.correctAnswer,
        isCorrect: isCorrect
      }]);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setGameState('results');
    }
  };

  const handleRestartGame = () => {
    handleStartGame();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getScorePercentage = () => {
    return Math.round((score / (questions.length * 10)) * 100);
  };

  const getScoreRating = () => {
    const percentage = getScorePercentage();
    if (percentage >= 90) return 'Mükemmel! 🌟';
    if (percentage >= 70) return 'Çok İyi! 👏';
    if (percentage >= 50) return 'İyi 😊';
    return 'Daha Çalışmalısın 📚';
  };

  return (
    <div className="app">
      {gameState === 'start' && (
        <div className="start-screen">
          <div className="start-content">
            <h1 className="title">📚 KPSS Tarih & Coğrafya</h1>
            <h2 className="subtitle">Bilgi Yarışması</h2>
            <div className="start-info">
              <p>✅ Toplam {questions.length} soru</p>
              <p>⏱️ Süre: 10 dakika</p>
              <p>📊 Her doğru cevap 10 puan</p>
              <p>🎯 Maksimum puan: {questions.length * 10}</p>
            </div>
            <button className="btn-start" onClick={handleStartGame}>
              Başla
            </button>
          </div>
        </div>
      )}

      {gameState === 'quiz' && (
        <div className="quiz-screen">
          <div className="quiz-header">
            <div className="header-item">
              <span className="label">Soru</span>
              <span className="value">{currentQuestionIndex + 1}/{questions.length}</span>
            </div>
            <div className="header-item">
              <span className="label">Puan</span>
              <span className="value">{score} / {questions.length * 10}</span>
            </div>
            <div className={`header-item ${timeLeft < 60 ? 'warning' : ''}`}>
              <span className="label">Kalan Süre</span>
              <span className="value">{formatTime(timeLeft)}</span>
            </div>
          </div>

          <div className="category-scores">
            <div className="category-score tarih">
              <span>Tarih</span>
              <strong>{categoryScores.Tarih}</strong>
            </div>
            <div className="category-score cografi">
              <span>Coğrafya</span>
              <strong>{categoryScores.Coğrafya}</strong>
            </div>
          </div>

          <div className="question-card">
            <div className="question-category">
              {questions[currentQuestionIndex].category}
            </div>
            <h2 className="question-text">
              {questions[currentQuestionIndex].question}
            </h2>

            <div className="options">
              {questions[currentQuestionIndex].options.map((option, index) => (
                <button
                  key={index}
                  className={`option-btn ${
                    selectedAnswer === index ? 'selected' : ''
                  } ${
                    answered && index === questions[currentQuestionIndex].correctAnswer
                      ? 'correct'
                      : ''
                  } ${
                    answered && selectedAnswer === index && selectedAnswer !== questions[currentQuestionIndex].correctAnswer
                      ? 'incorrect'
                      : ''
                  }`}
                  onClick={() => handleAnswerClick(index)}
                  disabled={answered}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="option-text">{option}</span>
                </button>
              ))}
            </div>

            {answered && (
              <div className="explanation">
                <p><strong>Açıklama:</strong> {questions[currentQuestionIndex].explanation}</p>
              </div>
            )}

            {answered && (
              <button className="btn-next" onClick={handleNextQuestion}>
                {currentQuestionIndex < questions.length - 1
                  ? 'Sonraki Soru'
                  : 'Sonuçları Gör'}
              </button>
            )}
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`
              }}
            />
          </div>
        </div>
      )}

      {gameState === 'results' && (
        <div className="results-screen">
          <div className="results-content">
            <h1 className="results-title">🎉 Test Tamamlandı!</h1>
            
            <div className="final-score">
              <div className="score-circle">
                <div className="score-number">{score}</div>
                <div className="score-max">/ {questions.length * 10}</div>
              </div>
            </div>

            <div className="score-percentage">
              <h2>{getScorePercentage()}%</h2>
              <p className="rating">{getScoreRating()}</p>
            </div>

            <div className="category-results">
              <div className="category-result">
                <h3>📖 Tarih</h3>
                <div className="category-score-display">
                  {categoryScores.Tarih} / 50
                </div>
                <div className="category-percentage">
                  %{Math.round((categoryScores.Tarih / 50) * 100)}
                </div>
              </div>
              <div className="category-result">
                <h3>🗺️ Coğrafya</h3>
                <div className="category-score-display">
                  {categoryScores.Coğrafya} / 50
                </div>
                <div className="category-percentage">
                  %{Math.round((categoryScores.Coğrafya / 50) * 100)}
                </div>
              </div>
            </div>

            <div className="stats">
              <div className="stat">
                <span className="stat-label">Tamamlanan Süresi</span>
                <span className="stat-value">{formatTime(totalTime - timeLeft)}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Doğru Cevaplar</span>
                <span className="stat-value">{answers.filter(a => a.isCorrect).length} / {questions.length}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Yanlış Cevaplar</span>
                <span className="stat-value">{answers.filter(a => !a.isCorrect).length} / {questions.length}</span>
              </div>
            </div>

            <button className="btn-restart" onClick={handleRestartGame}>
              Tekrar Dene
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;