import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data/mockData';
import { Icon } from '../components/Icons';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* 1. Main Stats */}
      <section className="dashboard-grid">
        <div className="main-stat-card">
          <div className="card-top">
            <span className="label">등록 전문가</span>
            <span className="stat-icon-wrapper"><Icon name="Users" size={20} /></span>
          </div>
          <div className="card-bottom">
            <span className="value">410+</span>
            <span className="stat-trend positive">+12%</span>
          </div>
        </div>
        <div className="main-stat-card">
          <div className="card-top">
            <span className="label">레퍼런스 검증 완료</span>
            <span className="stat-icon-wrapper"><Icon name="CheckCircle" size={20} /></span>
          </div>
          <div className="card-bottom">
            <span className="value">328</span>
            <span className="stat-trend positive">+8%</span>
          </div>
        </div>
        <div className="main-stat-card">
          <div className="card-top">
            <span className="label">평균 매칭 시간</span>
            <span className="stat-icon-wrapper"><Icon name="Clock" size={20} /></span>
          </div>
          <div className="card-bottom">
            <span className="value">2.4일</span>
            <span className="stat-trend negative">-15%</span>
          </div>
        </div>
        <div className="main-stat-card">
          <div className="card-top">
            <span className="label">이번 달 매칭</span>
            <span className="stat-icon-wrapper"><Icon name="TrendingUp" size={20} /></span>
          </div>
          <div className="card-bottom">
            <span className="value">67건</span>
            <span className="stat-trend positive">+23%</span>
          </div>
        </div>
      </section>

      {/* 2. Tech Categories */}
      <section className="category-section" style={{ marginTop: '40px' }}>
        <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#343C6A' }}>기술 분야별 전문가</h2>
          <button style={{ color: 'var(--secondary-color)', fontWeight: '700', background: 'none' }}>전체 보기</button>
        </div>
        <div className="category-grid">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="category-card"
              onClick={() => navigate(`/search?cat=${cat.id}`)}
            >
              <div className="cat-card-top">
                <div className="cat-icon-box">
                  <Icon name={cat.icon} size={22} />
                </div>
                <div className="cat-count-pill">{cat.count}명</div>
              </div>
              <div className="cat-info">
                <h3>{cat.name}</h3>
                <p>{cat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Quick Search Moved to Bottom */}
      <div className="recent-activity-card" style={{ marginTop: '40px', background: 'white', padding: '30px', borderRadius: '25px', boxShadow: 'var(--shadow-sm)' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '20px' }}>간편 전문가 검색</h2>
        <div style={{ display: 'flex', gap: '20px' }}>
          <input type="text" placeholder="전문 분야 (예: AI Architect)" style={{ flex: 1, padding: '15px 25px', borderRadius: '15px', border: '1px solid #E6EFF5', background: '#F1F4F9' }} />
          <button style={{ background: 'var(--secondary-color)', color: 'white', padding: '0 40px', borderRadius: '15px', fontWeight: '700' }}>검색</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
