import './App.css';
import { useState, useEffect, useRef } from 'react';

function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const [images] = useState([
    'https://via.placeholder.com/600x600/2A2A2A/444444?text=Travel+Memories',
    'https://via.placeholder.com/600x600/2A2A2A/444444?text=Team+Events',
    'https://via.placeholder.com/600x600/2A2A2A/444444?text=Product+Launch',
    'https://via.placeholder.com/600x600/2A2A2A/444444?text=Conference+Talk',
    'https://via.placeholder.com/600x600/2A2A2A/444444?text=Client+Meeting',
    'https://via.placeholder.com/600x600/2A2A2A/444444?text=Team+Outing',
    'https://via.placeholder.com/600x600/2A2A2A/444444?text=Award+Night',
    'https://via.placeholder.com/600x600/2A2A2A/444444?text=Office+Party',
  ]);

  const tabContent = {
    about: `Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.\n\nI was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4-year-old twin daughters—Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM for school drop-offs.`,
    experiences: `Over the past decade, I've had the privilege of helping businesses transform their customer relationships through technology. Starting as an SMB account executive at a startup, I learned the importance of truly understanding client needs.\n\nAt Salesforce, I've worked with Fortune 500 companies to implement enterprise-wide CRM solutions, earning Top Sales Rep recognition in 2021 and 2022.`,
    recommended: `I love connecting my clients with solutions that make a real difference. Check out some of our success stories:\n\n• Helped TechCorp increase customer retention by 45%\n• Streamlined GlobalFoods' sales process, saving 20+ hours per week\n• Implemented custom solution for StartupX, leading to 3x growth in 6 months`
  };

  const tabs = ['about', 'experiences', 'recommended'];

  const sliderViewportRef = useRef(null);
  const [slideWidth, setSlideWidth] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStateRef = useRef({ dragging: false, startX: 0 });

  useEffect(() => {
    function measureSlide() {
      const vp = sliderViewportRef.current;
      if (!vp) return setSlideWidth(0);
      setSlideWidth(vp.clientWidth / 3);
    }
    measureSlide();
    window.addEventListener('resize', measureSlide);
    return () => window.removeEventListener('resize', measureSlide);
  }, []);

  const handlePointerDown = (e) => {
    if (images.length <= 3) return;
    dragStateRef.current.dragging = true;
    dragStateRef.current.startX = e.clientX || (e.touches && e.touches[0]?.clientX) || 0;
  };
  const handlePointerMove = (e) => {
    if (!dragStateRef.current.dragging) return;
    const x = e.clientX || (e.touches && e.touches[0]?.clientX) || 0;
    setDragOffset(x - dragStateRef.current.startX);
  };
  const stopDrag = () => {
    if (!dragStateRef.current.dragging) return;
    dragStateRef.current.dragging = false;
    const threshold = Math.max(10, slideWidth / 4);
    if (dragOffset <= -threshold) {
      setCurrentImageIndex((prev) => Math.min(prev + 1, images.length - 3));
    } else if (dragOffset >= threshold) {
      setCurrentImageIndex((prev) => Math.max(0, prev - 1));
    }
    setDragOffset(0);
  };

  const handleAddImage = () => {
    const newImage = `https://via.placeholder.com/300x300/2A2A2A/444444?text=Abstract+${images.length + 1}`;
    setImages([...images, newImage]);
  };

  return (
    <div className="min-h-screen bg-[#1E1E1E] p-8">
      <div className="max-w-8xl mx-auto flex gap-8">
        <div className="hidden md:flex w-1/2">
          <div className="w-full h-[calc(100vh-64px)] max-h-[calc(100vh-64px)] bg-[#232629] rounded-[14px] p-6 text-[#D0D0D0] overflow-auto shadow-[0_8px_20px_rgba(0,0,0,0.2)]">
            <div className="text-sm leading-[1.5] whitespace-pre-line">
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 space-y-6">
          <div className="bg-[#2A2A2A] rounded-[12px] p-6 shadow-[0_8px_16px_rgba(0,0,0,0.15)]">
            <div className="relative mb-6">
              <div className="flex rounded-[10px] neo-inset p-1 space-x-1">
                {tabs.map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className={`relative z-10 flex-1 text-center px-4 py-2 text-sm transition-colors duration-200 rounded-lg ${
                      activeTab === t
                        ? 'text-white font-medium neo-pill'
                        : 'text-[#8E8E8E] hover:text-white'
                    }`}
                  >
                    {t === 'about' ? 'About Me' : t === 'experiences' ? 'Experiences' : 'Recommended'}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden">
              <div
                className="flex w-full transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${tabs.indexOf(activeTab) * 100}%)` }}
              >
                {tabs.map((t) => (
                  <div key={t} className="w-full flex-shrink-0">
                    <p className="text-[#CDCDCD] leading-[1.6] text-[15px] whitespace-pre-line">
                      {tabContent[t]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[#2A2A2A] rounded-[12px] p-6 shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <h2 className="text-white text-[18px] font-medium">Gallery</h2>
              </div>
              <div className="flex items-center space-x-3">
                <button onClick={handleAddImage} className="neo-pill px-4 py-2 flex items-center space-x-2 text-[14px] font-medium">
                  <span>+ ADD IMAGE</span>
                </button>
                <button
                  onClick={() => setCurrentImageIndex((prev) => Math.max(0, prev - 1))}
                  className={`neo-inset rounded-full p-2 transition-opacity ${
                    currentImageIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#333]'
                  }`}
                  disabled={currentImageIndex === 0}
                >
                  <svg className="w-5 h-5 text-[#B2B2B2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => setCurrentImageIndex((prev) => Math.min(prev + 1, images.length - 3))}
                  className={`neo-inset rounded-full p-2 transition-opacity ${
                    currentImageIndex >= images.length - 3 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#333]'
                  }`}
                  disabled={currentImageIndex >= images.length - 3}
                >
                  <svg className="w-5 h-5 text-[#B2B2B2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="overflow-hidden">
              <div
                ref={sliderViewportRef}
                className="relative overflow-hidden select-none"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={stopDrag}
                onPointerLeave={stopDrag}
              >
                <div
                  className="flex"
                  style={{
                    width: slideWidth ? `${images.length * slideWidth}px` : undefined,
                    transform: `translateX(${ -currentImageIndex * (slideWidth || 0) + dragOffset }px)`,
                    transition: dragOffset ? 'none' : 'transform 500ms ease-in-out'
                  }}
                >
                  {images.map((image, index) => (
                    <div key={index} className="flex-none px-2" style={{ width: slideWidth ? `${slideWidth}px` : '33.333%' }}>
                      <div className="aspect-square bg-[#3A3A3A] rounded-[8px] overflow-hidden neo-inset neo-hover">
                        <img src={image} alt={image.split('text=')[1].replace(/\+/g, ' ')} className="w-full h-full object-cover" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
