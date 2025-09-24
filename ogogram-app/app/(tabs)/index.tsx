import React, { useState } from "react";
import "./App.css";
import { FaTshirt, FaCar, FaAppleAlt, FaLaptop, FaTools, FaHammer, FaHome, FaFootballBall, FaSoap, FaGift, FaLeaf, FaEllipsisH, FaPlus, FaComments, FaVideo, FaHeart, FaAd, FaUsers, FaBookmark, FaSearch } from "react-icons/fa";

const categories = [
  { name: "Одяг", color: "#FFCDD2", icon: <FaTshirt /> },
  { name: "Косметика", color: "#F8BBD0", icon: <FaAppleAlt /> },
  { name: "Іграшки", color: "#E1BEE7", icon: <FaGift /> },
  { name: "Хімія", color: "#D1C4E9", icon: <FaSoap /> },
  { name: "Нерухомість", color: "#C5CAE9", icon: <FaHome /> },
  { name: "Будматеріали", color: "#BBDEFB", icon: <FaHammer /> },
  { name: "Послуги", color: "#B3E5FC", icon: <FaTools /> },
  { name: "Автозапчастини", color: "#B2EBF2", icon: <FaCar /> },
  { name: "Сад", color: "#B2DFDB", icon: <FaLeaf /> },
  { name: "Електроніка", color: "#C8E6C9", icon: <FaLaptop /> },
  { name: "Спорт", color: "#DCEDC8", icon: <FaFootballBall /> },
  { name: "Інше", color: "#FFECB3", icon: <FaEllipsisH /> },
];

const stories = [
  { color: "linear-gradient(45deg, #FF8A80, #FF5252)" },
  { color: "linear-gradient(45deg, #FF80AB, #FF4081)" },
  { color: "linear-gradient(45deg, #EA80FC, #E040FB)" },
  { color: "linear-gradient(45deg, #8C9EFF, #536DFE)" },
  { color: "linear-gradient(45deg, #80D8FF, #40C4FF)" },
  { color: "linear-gradient(45deg, #A7FFEB, #64FFDA)" },
];

const App = () => {
  const [activeTab, setActiveTab] = useState("Повідомлення");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStory, setSelectedStory] = useState(null);

  const openModal = (story) => {
    setSelectedStory(story);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedStory(null);
  };

  return (
    <div className="container">
      {/* Бокова панель */}
      <div className="sidebar">
        <Tab icon={<FaComments />} label="Повідомлення" color="#FFCDD2" active={activeTab === "Повідомлення"} onClick={() => setActiveTab("Повідомлення")} />
        <Tab icon={<FaVideo />} label="Відеооголошення" color="#F8BBD0" active={activeTab === "Відеооголошення"} onClick={() => setActiveTab("Відеооголошення")} />
        <Tab icon={<FaHeart />} label="Улюблені" color="#E1BEE7" active={activeTab === "Улюблені"} onClick={() => setActiveTab("Улюблені")} />
        <Tab icon={<FaPlus />} label="Додати оголошення" color="#D1C4E9" active={activeTab === "Додати оголошення"} onClick={() => setActiveTab("Додати оголошення")} />
        <Tab icon={<FaAd />} label="Реклама" color="#C5CAE9" active={activeTab === "Реклама"} onClick={() => setActiveTab("Реклама")} />
        <Tab icon={<FaUsers />} label="Спільнота" color="#BBDEFB" active={activeTab === "Спільнота"} onClick={() => setActiveTab("Спільнота")} />
        <Tab icon={<FaBookmark />} label="Збережені" color="#B3E5FC" active={activeTab === "Збережені"} onClick={() => setActiveTab("Збережені")} />
      </div>

      {/* Основний контент */}
      <div className="main-content">
        <div className="search-bar-container">
          <input type="text" className="search-bar" placeholder="Пошук..." />
          <button className="search-button">
            <FaSearch />
          </button>
        </div>

        <div className="categories">
          {categories.map((category, index) => (
            <div
              key={index}
              className="category-card"
              style={{ backgroundColor: category.color }}
            >
              {category.icon}
              <span>{category.name}</span>
            </div>
          ))}
        </div>

        <div className="stories">
          {stories.map((story, index) => (
            <div
              key={index}
              className="story-card"
              style={{ background: story.color }}
              onClick={() => openModal(story)}
            >
              <FaPlus />
            </div>
          ))}
        </div>

        <div className="ads-section">
          <h2>Рекомендовані оголошення</h2>
          {/* Приклади оголошень */}
          {[...Array(5)].map((_, index) => (
            <div key={index} className="ad-card">
              <p>Оголошення #{index + 1}</p>
              <button>Зв'язатися</button>
            </div>
          ))}
        </div>
      </div>

      {/* Модальне вікно */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Історія</h2>
            <input type="text" placeholder="Назва" className="modal-input" />
            <textarea placeholder="Опис" className="modal-input"></textarea>
            <input type="number" placeholder="Ціна" className="modal-input" />
            <div className="photo-upload">
              <input type="file" accept="image/*" multiple />
              <button>Завантажити фото (макс. 3)</button>
            </div>
            <button className="save-button">Зберегти</button>
            <button className="close-button" onClick={closeModal}>Закрити</button>
          </div>
        </div>
      )}
    </div>
  );
};

const Tab = ({ icon, label, color, active, onClick }) => (
  <div className={`tab ${active ? 'active' : ''}`} style={{ backgroundColor: color }} onClick={onClick}>
    {icon}
    <span>{label}</span>
  </div>
);



export default App;