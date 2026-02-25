import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import ExpertList from './pages/ExpertList';
import ExpertDetail from './pages/ExpertDetail';
import './styles/variables.css';
import './styles/Layout.css';
import logo from './assets/logo.png';

const Layout = ({ children }) => {
    const location = useLocation();

    // Dynamic header title based on route
    const getHeaderTitle = () => {
        if (location.pathname === '/') return '대시보드';
        if (location.pathname.startsWith('/search')) return '전문가 검색';
        if (location.pathname.startsWith('/expert')) return '전문가 상세 프로필';
        return '매칭 플랫폼';
    };

    return (
        <div className="layout-container">
            <aside className="sidebar">
                <div className="logo-section" style={{ padding: '0 24px', marginBottom: '30px' }}>
                    <Link to="/" style={{ display: 'block', textDecoration: 'none' }}>
                        <img
                            src={logo}
                            alt="Direct Sourcing"
                            style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                    </Link>
                </div>



                <nav className="nav-menu">
                    <Link to="/" className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}>
                        대시보드
                    </Link>
                    <Link to="/search" className={`nav-item ${location.pathname.startsWith('/search') ? 'active' : ''}`}>
                        전문가 검색
                    </Link>
                    <div className="nav-section-title">분야별 전문가</div>
                    <Link to="/search?cat=ai-llm" className="nav-sub-item">AI/LLM</Link>
                    <Link to="/search?cat=cloud-native" className="nav-sub-item">Cloud Native</Link>
                    <Link to="/search?cat=mobile-app" className="nav-sub-item">Mobile App</Link>
                    <Link to="/search?cat=backend" className="nav-sub-item">Backend</Link>
                    <Link to="/search?cat=frontend" className="nav-sub-item">Frontend</Link>
                    <Link to="/search?cat=data-engineering" className="nav-sub-item">Data engineering</Link>
                    <Link to="/search?cat=security" className="nav-sub-item">Security</Link>
                    <Link to="/search?cat=infra-devops" className="nav-sub-item">Infra/DevOps</Link>
                </nav>

                <div className="sidebar-promo">
                    <div style={{ fontSize: '30px', marginBottom: '10px' }}>⚡</div>
                    <div style={{ fontWeight: '800', fontSize: '14px', marginBottom: '5px' }}>공고 등록</div>
                    <p>위시켓에서 프로젝트 공고 등록을 통해 더 많은 이력서를 받아 볼수 있습니다.</p>
                    <button className="btn-promo">간편등록 하기</button>
                </div>
            </aside>

            <main className="main-content">
                <header className="main-header">
                    <div className="header-title">
                        <h2>{getHeaderTitle()}</h2>
                    </div>
                    <div className="header-actions">

                        <div className="icon-btn">⚙️</div>
                        <div className="icon-btn">🔔</div>
                        <div className="user-avatar-circle" style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#eee', overflow: 'hidden' }}>
                            <img src="https://ui-avatars.com/api/?name=Barly+Vallendito&background=random" alt="User" style={{ width: '100%', height: '100%' }} />
                        </div>
                    </div>
                </header>
                <div className="page-wrapper">
                    {children}
                </div>
            </main>
        </div>
    );
};

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/search" element={<ExpertList />} />
                    <Route path="/expert/:id" element={<ExpertDetail />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
