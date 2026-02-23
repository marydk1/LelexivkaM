import React, { useState } from 'react';
// Імпорт Swiper та його модулів
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { 
  CalendarDays, 
  Droplets, 
  Leaf, 
  Heart, 
  Car,
  Home, 
  Sun,
  Maximize,
  MapPin,
  TrendingUp,
  FileText,
  Zap,
  Flame,
  Tag,
  Phone,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

// Стилі Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './index.css';

// --- ДОПОМІЖНИЙ КОМПОНЕНТ ДЛЯ ПЕРЕМИКАННЯ ФОТО ---
const ImageToggle = ({ src1, src2, alt }) => {
  const [isFirst, setIsFirst] = useState(true);

  return (
    <div 
      className="location-image-wrapper" 
      onClick={() => setIsFirst(!isFirst)} 
      style={{ cursor: 'pointer', position: 'relative' }}
    >
      <img 
        src={isFirst ? src1 : src2} 
        alt={alt} 
        className="location-img" 
        style={{ transition: 'opacity 0.3s ease-in-out' }}
      />
      <div style={{
        position: 'absolute', 
        bottom: '15px', 
        right: '15px', 
        background: 'rgba(45, 90, 39, 0.8)', 
        color: 'white', 
        padding: '6px 12px', 
        borderRadius: '20px', 
        fontSize: '12px',
        pointerEvents: 'none',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
      }}>
        Натисніть, щоб змінити вигляд
      </div>
    </div>
  );
};

function App() {
  // Стан для повноекранного режиму
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  // Масив з фотографій для слайдера
  const sliderImages = [
    "/assets/mapview.jpg",
    "/assets/village-view.jpg",
    "/assets/Home1.JPG",
    "/assets/Home3.JPG",
    "/assets/Home4.JPG",
    "/assets/Home5.JPG",
    "/assets/UMAP.PNG"
  ];

  const openFullScreen = (index) => {
    setCurrentImgIndex(index);
    setIsFullScreen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeFullScreen = () => {
    setIsFullScreen(false);
    document.body.style.overflow = 'auto';
  };

  const nextImg = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev + 1) % sliderImages.length);
  };

  const prevImg = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  return (
    <div className="landing-page">
      
      {/* --- БЛОК 1: HERO SECTION --- */}
      <header className="hero">
        <div className="hero-view-area"></div>
        <div className="hero-content-area">
          <div className="container">
            <div className="hero-text-wrapper">
              <h1 className="hero-title-main">Продається ділянка з нерухомістю:</h1>
              <h2 className="hero-title-sub">Eкологічний осередок Яворівщини</h2>
              <p className="hero-paragraph">
                Ділянка межує з Яворівським національним парком,  <br className="desktop-only" />
                 а спортивне озеро розташоване у пішій доступності. <br className="desktop-only" />
              </p>
              <a 
                href="#object-details" 
                className="hero-action-btn" 
                style={{ 
                  textDecoration: 'none', 
                  display: 'inline-flex', 
                  width: 'fit-content',
                  alignItems: 'center',
                  gap: '12px' 
                }}
              >
                <MapPin size={24} strokeWidth={2} />
                <span>Деталі об'єкта</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* --- БЛОК 7: ДЕТАЛІ ОБ'ЄКТА --- */}
      <section className="object-details" id="object-details">
        <div className="container-narrow">
          <h2 className="section-title">Деталі об'єкта</h2>
          
          <div className="location-image-wrapper slider-container">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={10}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              className="mySwiper"
            >
              {sliderImages.map((img, index) => (
                <SwiperSlide key={index}>
                  <div className="slide-content" onClick={() => openFullScreen(index)}>
                    <img src={img} alt={`Слайд ${index + 1}`} className="location-img" />
                    <div className="fullscreen-icon-overlay">
                      <Maximize size={32} color="white" />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="details-card">
            <div className="specs-group">
              <div className="spec-line">
                <Maximize size={20} className="spec-line-icon" />
                <p>Площа ділянки: <strong>0.0927 га (9.27 соток)</strong></p>
              </div>
              <div className="spec-line">
                <MapPin size={20} className="spec-line-icon" />
                <p>Розташування: <strong>с. Лелехівка, Львівська обл.</strong></p>
              </div>
              <div className="spec-line">
                <TrendingUp size={20} className="spec-line-icon" />
                <p>Рельєф: <strong> Пагорб</strong></p>
              </div>
              
            </div>

            <hr className="details-hr" />

            <div className="specs-group">
              <h3 className="specs-subtitle">Комунікації:</h3>
              <div className="spec-line">
                <Zap size={20} className="spec-line-icon icon-green" />
                <p>Електрика: підведено</p>
              </div>
              <div className="spec-line">
                <Flame size={20} className="spec-line-icon icon-gray" />
                <p>Газ: поруч</p>
              </div>
              <div className="spec-line">
                <Droplets size={20} className="spec-line-icon icon-blue" />
                <p>Вода: потрібна свердловина</p>
              </div>
            </div>

            <hr className="details-hr" />

            <div className="specs-group">
              <h3 className="specs-subtitle">Інфраструктура:</h3>
              <p className="infra-description">
                Поруч продуктовий магазин, церква, зупинка громадського транспорту, спортивне озеро, вихід до національного парку, кладовище та облаштована дорога до каплички
              </p>
            </div>

            <div className="price-tag-container">
              <div className="price-button">
                <Tag size={24} className="price-icon" />
                <span className="price-text">Вартість:</span>
                <span className="price-amount">$100,000</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- БЛОК 2: ЧОМУ ЛЕЛЕХІВКА --- */}
      <section className="why-lelehivka">
        <div className="container-narrow">
          <h2 className="section-title">Що робить локацію в Лелехівці особливою?</h2>
          
          <div className="location-image-wrapper">
            <img src="/assets/lelehivka-photo.jpg" alt="Вид на Лелехівку" className="location-img" />
          </div>

          <div className="perks-column">
            <div className="perk-card">
              <div className="perk-icon-wrapper">
                <Droplets className="perk-icon" size={28} />
              </div>
              <div className="perk-text">
                <h3>Спортивне озеро</h3>
                <p>Озеро в Лелехівці є однією з головних особливостей села та добре відоме серед поціновувачів риболовлі як доглянута та багата на рибу водойма. Тут створені всі умови для спокійного відпочинку з вудкою: доглянута водойма з облаштованою береговою лінією.
Це місце, де можна провести час у тиші на світанку, насолоджуючись навколишньою природою</p>
              </div>
            </div>

            <div className="perk-card">
              <div className="perk-icon-wrapper">
                <Leaf className="perk-icon" size={28} />
              </div>
              <div className="perk-text">
                <h3>Національний парк</h3>
                <p>Ділянка межує із заповідною зоною Яворівського національного природного парку. Це сотні гектарів соснових та букових лісів, які забезпечують чисте повітря та захищеність від щільної забудови в майбутньому. 
Завдяки великій площі, воно ідеально підходить для ранкових пробіжок уздовж берега.
Тут прокладено екологічні стежки та маршрути для піших чи велосипедних прогулянок</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- БЛОК 3: СИМВОЛ СПОКОЮ ТА ЛОГІСТИКА --- */}
      <section className="why-lelehivka pt-0">
        <div className="container-narrow">
          <div className="location-image-wrapper">
            <img src="/assets/church-view.jpg" alt="Церква в Лелехівці" className="location-img" />
          </div>
          
          <div className="perks-column">
            <div className="perk-card">
              <div className="perk-icon-wrapper">
                <Heart className="perk-icon" size={28} />
              </div>
              <div className="perk-text">
                <h3>Церква та духовна спадщина</h3>
                <p>Особливу атмосферу села створює дерев'яна Церква Собору Пресвятої Богородиці. Це пам’ятка архітектури, яка вже понад півтора століття є духовним осередком громади. Храм збудований у традиційному галицькому стилі й розташований на пагорбі, звідки відкривається вид на всю околицю</p>
              </div>
            </div>

            <div className="perk-card">
              <div className="perk-icon-wrapper">
                <Car className="perk-icon" size={28} />
              </div>
              <div className="perk-text">
                <h3>Зручна логістика</h3>
                <p>Ви отримаєте переваги заміського життя зі зручним доїздом. Ділянка розташована в центральній частині, що гарантує доступ до всієї інфраструктури.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

     

      {/* --- БЛОК 8: КОНТАКТИ --- */}
      <section className="contact-section">
        <div className="container-narrow">
          <h2 className="section-title">Чекаємо на вас у Лелехівці</h2>
          
          <div className="contact-info-card">
            <div className="contact-line">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Лелехівка,Львівська+область" 
                target="_blank" 
                rel="noopener noreferrer"
                title="Відкрити на карті"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  textDecoration: 'underline', 
                  color: '#2d5a27',
                  fontWeight: '500'
                }}
              >
                <MapPin size={20} className="contact-icon-green" />
                <span>с. Лелехівка, Львівська область</span>
              </a>
            </div>
            <div className="contact-line">
              <Phone size={20} className="contact-icon-green" />
              <a href="tel:+380977180116"><strong>+380 (97) 718 01 16</strong></a>
            </div>
          </div>

          <footer className="footer-simple">
            <p>Ваша ідеальна ділянка чекає</p>
            <span>Напишіть нам, щоб обрати зручний час для знайомства з місцем</span>
          </footer>
        </div>
      </section>

      {/* --- МОДАЛЬНЕ ВІКНО --- */}
      {isFullScreen && (
        <div 
          className="fs-overlay" 
          onClick={closeFullScreen}
          style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0,0,0,0.95)', zIndex: 9999, display: 'flex',
            alignItems: 'center', justifyContent: 'center'
          }}
        >
          <button onClick={closeFullScreen} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={40} color="white" />
          </button>

          <button onClick={prevImg} style={{ position: 'absolute', left: 20, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', padding: 10, cursor: 'pointer' }}>
            <ChevronLeft size={40} color="white" />
          </button>

          <img 
            src={sliderImages[currentImgIndex]} 
            alt="Full view" 
            style={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain' }} 
          />

          <button onClick={nextImg} style={{ position: 'absolute', right: 20, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', padding: 10, cursor: 'pointer' }}>
            <ChevronRight size={40} color="white" />
          </button>

          <div style={{ position: 'absolute', bottom: 20, color: 'white', fontSize: '18px' }}>
            {currentImgIndex + 1} / {sliderImages.length}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;