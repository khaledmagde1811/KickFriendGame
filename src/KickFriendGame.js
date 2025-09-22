// ==============================================
// لعبة اركل صاحبك - مصححة ومحسنة
// ==============================================

import React, { useState, useEffect, useRef } from 'react';
import { Play, Home, RotateCcw, Trophy, Clock, Target } from 'lucide-react';
import laughVideo from "./video/laugh.mp4";
import img from './assets/23351f05-a736-4e87-be68-277c4c1fd334.png';
import img1 from './assets/42e535d1-b442-4211-813d-286b7a4417a2.png';

const KickFriendGame = () => {
  // ========== المتغيرات الأساسية ==========
  const [currentPage, setCurrentPage] = useState('home'); // home, game, score
  const [score, setScore] = useState(0);                  // نقاط اللاعب
  const [timeLeft, setTimeLeft] = useState(30);          // الوقت المتبقي
  const [gameActive, setGameActive] = useState(false);    // حالة اللعبة
  const [kickAnimation, setKickAnimation] = useState(false); // أنيميشن الركلة
  const [showMessage, setShowMessage] = useState('');     // رسائل التحفيز
  const [flyingFaces, setFlyingFaces] = useState([]);     // الوجوه الطائرة
  const [nextFaceId, setNextFaceId] = useState(0);        // معرف الوجه التالي
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  
  // حالة تتبع إذا كان الوجه مضروب أم لا (true = مضروب، false = عادي)
  const [faceIsHurt, setFaceIsHurt] = useState(false);
  const timerRef = useRef(null);

  // ========== إعدادات صور صاحبك ==========
  const friendImages = {
    normal: img,   // الصورة العادية قبل الضرب
    hurt: img1     // الصورة بعد الضرب (وجه متألم أو مضروب)
  };

  // ========== منطق العداد التنازلي ==========
  useEffect(() => {
    if (gameActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameActive(false);
            setCurrentPage('score');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [gameActive, timeLeft]);

  // ========== تتبع موضع الماوس ==========
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    if (currentPage === 'game') {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [currentPage]);

  // ========== بدء اللعبة ==========
  const startGame = () => {
    setCurrentPage('game');
    setScore(0);
    setTimeLeft(30);
    setGameActive(true);
    setShowMessage('');
    setFaceIsHurt(false);
  };

  // ========== التعامل مع الركلة ==========
  const handleKick = () => {
    if (!gameActive) return;
    
    // زيادة النقاط
    setScore(prev => prev + 1);
    // تشغيل أنيميشن الركلة
    setKickAnimation(true);
    // تغيير الوجه للوجه المضروب
    setFaceIsHurt(true);
    
    // إنشاء وجه طائر جديد في مكان عشوائي على الشاشة
    const newFace = {
      id: nextFaceId,
      x: Math.random() * (window.innerWidth - 100),
      y: Math.random() * (window.innerHeight - 100),
      rotation: Math.random() * 720 - 360,
      scale: Math.random() * 0.5 + 0.5,
      isHurt: Math.random() > 0.3
    };
    
    setFlyingFaces(prev => [...prev, newFace]);
    setNextFaceId(prev => prev + 1);
    
    // إزالة الوجه الطائر بعد انتهاء الأنيميشن (2 ثانية)
    setTimeout(() => {
      setFlyingFaces(prev => prev.filter(face => face.id !== newFace.id));
    }, 2000);
    
    // رسائل تحفيزية عشوائية
    const messages = ['باخ!', 'تستاهل!', 'كمان واحدة!', 'مش كفاية!', 'استمر!', 'في وشك!', 'طار!', 'اوووووه!'];
    setShowMessage(messages[Math.floor(Math.random() * messages.length)]);
    
    // إيقاف الأنيميشن وإرجاع الوجه لطبيعته بعد 400ms
    setTimeout(() => {
      setKickAnimation(false);
      setShowMessage('');
      setFaceIsHurt(false);
    }, 400);
  };

  // ========== إنهاء اللعبة مبكراً ==========
  const endGame = () => {
    setGameActive(false);
    setCurrentPage('score');
  };

  // ========== إعادة تشغيل اللعبة ==========
  const resetGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameActive(false);
    setKickAnimation(false);
    setShowMessage('');
    setFlyingFaces([]);
    setNextFaceId(0);
    setFaceIsHurt(false);
  };

  // ========== العودة للصفحة الرئيسية ==========
  const goHome = () => {
    resetGame();
    setCurrentPage('home');
  };

  // ========== الصفحة الرئيسية ==========
  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500 flex flex-col items-center justify-center p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-bounce">
            لو كنت فحل اضرب صادق وخلي بالك يا فهد انتا الي عليك الدور
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-md mx-auto">
          عندك 30 ثانية علشان تخلي صادق يندم إنه عرفك! 🦶💥
        </p>
      </div>

      {/* صورة صاحبك الحقيقية */}
      <div className="mb-12 relative">
        <div className="w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-pink-200 to-pink-100 rounded-full border-8 border-white shadow-2xl flex items-center justify-center overflow-hidden">
          {/* الصورة الحقيقية لصاحبك */}
          <img 
            src={friendImages.normal} 
            alt="صاحبك" 
            className="w-full h-full rounded-full object-cover"
            onError={(e) => {
              console.log("خطأ في تحميل الصورة:", e);
              // في حالة فشل تحميل الصورة، اعرض رسالة
              e.target.style.display = 'none';
            }}
          />
        </div>
        <div className="absolute -top-2 -right-2 md:-top-4 md:-right-4 bg-red-600 text-white px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-bold animate-pulse">
          صاحبك هنا 😈
        </div>
      </div>

      {/* زرار بدء اللعبة */}
      <button
        onClick={startGame}
        className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 md:px-12 md:py-4 rounded-full text-xl md:text-2xl font-bold shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center gap-3"
      >
        <Play className="w-6 h-6 md:w-8 md:h-8" />
        ابدأ اللعبة
      </button>

      {/* تعليمات اللعبة */}
      <div className="mt-8 text-white/80 text-center">
        <p className="text-base md:text-lg">🎯 اضغط بسرعة لتسجل أعلى نتيجة</p>
        <p className="text-sm mt-2">⏰ الوقت محدود - استغله كويس!</p>
        <p className="text-xs mt-1">🦶 الماوس هيبقى على شكل قدم!</p>
      </div>
    </div>
  );

  // ========== صفحة اللعب ==========
  const GamePage = () => (
    <div 
      className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden"
      style={{ cursor: 'none' }}
    >
      {/* كرسر القدم المخصص */}
      <div 
        className="fixed pointer-events-none z-50 text-2xl md:text-4xl transition-transform duration-100"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%) rotate(-45deg)'
        }}
      >
        🦶
      </div>
      
      {/* صور الوجوه الطائرة */}
      {flyingFaces.map(face => (
        <div
          key={face.id}
          className="fixed pointer-events-none z-40"
          style={{
            left: `${face.x}px`,
            top: `${face.y}px`,
            transform: `rotate(${face.rotation}deg) scale(${face.scale})`,
            animation: 'flyAway 2s ease-out forwards'
          }}
        >
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-white shadow-lg overflow-hidden">
            <img 
              src={face.isHurt ? friendImages.hurt : friendImages.normal} 
              alt="وجه طائر" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      ))}

      {/* شريط المعلومات العلوي */}
      <div className="w-full max-w-md mb-6 md:mb-8 flex justify-between items-center bg-white/20 backdrop-blur-sm rounded-lg p-3 md:p-4">
        <div className="flex items-center gap-2 text-white">
          <Clock className="w-5 h-5 md:w-6 md:h-6" />
          <span className="text-xl md:text-2xl font-bold">{timeLeft}s</span>
        </div>
        <div className="flex items-center gap-2 text-white">
          <Target className="w-5 h-5 md:w-6 md:h-6" />
          <span className="text-xl md:text-2xl font-bold">{score}</span>
        </div>
      </div>

      {/* رسائل التحفيز */}
      {showMessage && (
        <div className="mb-4 text-2xl md:text-4xl font-bold text-yellow-300 animate-bounce z-30">
          {showMessage}
        </div>
      )}

      {/* وجه صاحبك القابل للركل */}
      <div className="mb-6 md:mb-8 relative">
        <div 
          className={`w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-pink-200 to-pink-100 rounded-full border-4 md:border-8 border-white shadow-2xl flex items-center justify-center transform transition-all duration-300 ${
            kickAnimation ? 'scale-75 rotate-180' : 'hover:scale-105'
          }`}
          onClick={handleKick}
          style={{ cursor: 'none' }}
        >
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-2 md:border-4 border-white shadow-inner overflow-hidden">
            <img 
              src={faceIsHurt ? friendImages.hurt : friendImages.normal} 
              alt="وجه صاحبك" 
              className={`w-full h-full object-cover transition-all duration-200 ${
                kickAnimation ? 'brightness-75 contrast-125' : ''
              }`}
            />
            
            {/* تأثيرات إضافية عند الضرب */}
            {faceIsHurt && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute top-6 md:top-10 right-4 md:right-8 text-yellow-400 text-xl md:text-2xl animate-spin">⭐</div>
                <div className="absolute top-8 md:top-12 left-4 md:left-8 text-yellow-400 text-lg md:text-xl animate-bounce">✨</div>
                <div className="absolute bottom-6 md:bottom-10 right-8 md:right-12 text-red-400 text-base md:text-lg animate-pulse">💥</div>
              </div>
            )}
          </div>
        </div>
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold animate-pulse">
          اركله في وشه! 🦶💥
        </div>
      </div>

      {/* شريط التقدم */}
      <div className="w-full max-w-md mb-6 md:mb-8">
        <div className="bg-white/30 rounded-full h-3 md:h-4">
          <div 
            className="bg-yellow-400 rounded-full h-3 md:h-4 transition-all duration-1000"
            style={{ width: `${((30 - timeLeft) / 30) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* زرار إنهاء اللعبة */}
      <button
        onClick={endGame}
        className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 md:px-8 md:py-3 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all duration-200"
        style={{ cursor: 'pointer' }}
      >
        انهي اللعبة مبكراً
      </button>

      {/* أنماط CSS للأنيميشن */}
      <style jsx>{`
        @keyframes flyAway {
          0% {
            opacity: 1;
            transform: rotate(0deg) scale(1);
          }
          50% {
            opacity: 0.7;
            transform: rotate(360deg) scale(1.2);
          }
          100% {
            opacity: 0;
            transform: rotate(720deg) scale(0.5) translateY(-200px);
          }
        }
      `}</style>
    </div>
  );

  // ========== صفحة النتيجة ==========
  const ScorePage = () => {
    const getScoreMessage = () => {
      if (score >= 200) return "🏆 إنت وحش! صاحبك طار خلاص!";
      if (score >= 150) return "🔥 عظيم! وش صاحبك اتهد!";
      if (score >= 100) return "👍 كويس! صاحبك حس بالألم!";
      if (score >= 50) return "😊 مش بطال! بس ممكن أحسن";
      return "😅 إيه ده؟ صاحبك لسه واقف!";
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-500 via-teal-500 to-blue-500 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            انتهت اللعبة! 🎉
          </h1>
          
          {/* عرض النقاط */}
          <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-6 md:p-8 mb-8 max-w-md mx-auto">
            <div className="flex items-center justify-center gap-3 md:gap-4 mb-4">
              <Trophy className="w-8 h-8 md:w-12 md:h-12 text-yellow-400" />
              <span className="text-3xl md:text-5xl font-bold text-white">{score}</span>
              <span className="text-lg md:text-2xl text-white/80">ركلة</span>
            </div>
            <p className="text-lg md:text-2xl text-white font-bold">{getScoreMessage()}</p>
          </div>

          {/* فيديو "ضحكتني" */}
          <div className="bg-black/50 backdrop-blur-sm rounded-xl p-6 md:p-8 mb-8 max-w-md mx-auto">
            <div className="text-4xl md:text-6xl mb-4">🎭</div>
            <p className="text-white text-lg md:text-xl mb-4">"ضحكتني!"</p>
            
            <div className="rounded-xl overflow-hidden shadow-lg">
              <video
                src={laughVideo}
                autoPlay
                loop
                controls
                className="w-full max-h-60 rounded-xl"
                onError={(e) => {
                  console.log("خطأ في تحميل الفيديو:", e);
                }}
              >
                {/* رسالة بديلة إذا لم يعمل الفيديو */}
                <div className="bg-red-600 text-white px-4 py-8 text-center">
                  <p className="mb-2">📹 فيديو "ضحكتني"</p>
                  <p className="text-sm opacity-75">تأكد من وجود الفيديو في المسار الصحيح</p>
                </div>
              </video>
            </div>
          </div>
        </div>

        {/* أزرار التحكم */}
        <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
          <button
            onClick={startGame}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 md:px-8 md:py-4 rounded-full text-lg md:text-xl font-bold shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-3"
          >
            <RotateCcw className="w-5 h-5 md:w-6 md:h-6" />
            العب تاني
          </button>
          
          <button
            onClick={goHome}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 md:px-8 md:py-4 rounded-full text-lg md:text-xl font-bold shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-3"
          >
            <Home className="w-5 h-5 md:w-6 md:h-6" />
            الرئيسية
          </button>
        </div>

        {/* إحصائيات اللعبة */}
        <div className="mt-8 md:mt-12 bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white text-center max-w-md mx-auto">
          <p className="text-base md:text-lg">معدل الركل: <span className="font-bold">{(score / 30).toFixed(1)}</span> ركلة/ثانية</p>
          <p className="text-sm mt-2">🦶 حاول توصل لـ 200 ركلة المرة الجاية!</p>
          <p className="text-xs mt-1 opacity-75">صاحبك هيفتكرك كتير 😈</p>
        </div>
      </div>
    );
  };

  // ========== الدالة الرئيسية لعرض اللعبة ==========
  return (
    <div className="font-sans select-none">
      {/* التنقل بين صفحات اللعبة */}
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'game' && <GamePage />}
      {currentPage === 'score' && <ScorePage />}
    </div>
  );
};

export default KickFriendGame;