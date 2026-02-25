import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { EXPERTS } from '../data/mockData';
import '../styles/ExpertDetail.css';

const ExpertDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const expert = EXPERTS.find(e => e.id === id);

    if (!expert) return <div>전문가를 찾을 수 없습니다</div>;

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setShowModal(false);
            setSubmitted(false);
        }, 2000);
    };

    return (
        <div className="detail-container">
            <div className="detail-header">
                <button className="btn-back-modern" onClick={() => navigate(-1)}>← 목록으로 돌아가기</button>
            </div>

            <div className="detail-layout">
                <div className="profile-main">
                    <div className="modern-profile-card">
                        <div className="profile-bg-accent"></div>
                        <div className="profile-content">
                            <div className="profile-avatar-large" style={{ background: '#FFBB38' }}>
                                {expert.name[0]}
                            </div>
                            <div className="profile-text-info">
                                <div className="name-row">
                                    <h1>{expert.name}</h1>
                                    <span className="status-badge-modern">검증됨</span>
                                </div>
                                <p className="modern-title">{expert.title}</p>
                                <div className="tags-row">
                                    {expert.skills.map(skill => (
                                        <span key={skill} className="modern-tag">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {expert.referenceCheck && (
                        <div className="info-card-modern reference-section" style={{ marginBottom: '20px' }}>
                            <h3 className="section-title">레퍼런스 체크</h3>
                            <div className="reference-content">
                                <ul className="reference-list">
                                    <li>
                                        <div className="reference-reviewer">
                                            <span className="reviewer-name">{expert.referenceCheck.reviewerName}</span>
                                            <span className="reviewer-divider">|</span>
                                            <span className="reviewer-company">{expert.referenceCheck.reviewerCompany}</span>
                                        </div>
                                        <p className="reference-text">{expert.referenceCheck.testimonial}</p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    )}

                    <div className="info-card-modern">
                        <h3>전문 분야 및 경력</h3>
                        <p className="modern-summary">{expert.summary}</p>

                        <div className="experience-timeline-modern">
                            {expert.history.map((item, idx) => (
                                <div key={idx} className="modern-timeline-item">
                                    <div className="dot"></div>
                                    <div className="content">
                                        <span className="date">{item.date}</span>
                                        <h4>{item.role} @ {item.company}</h4>
                                        <p>{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <aside className="profile-sidebar">
                    <div className="action-card-modern">
                        <h3>상담 정보</h3>
                        <div className="info-row-modern">
                            <span className="label">투입 가능 시기</span>
                            <span className="value success">{expert.availability === 'Immediate' ? '즉시 가능' : expert.availability}</span>
                        </div>
                        <div className="info-row-modern">
                            <span className="label">활동 지역</span>
                            <span className="value">서울, 대한민국</span>
                        </div>
                        <div className="info-row-modern">
                            <span className="label">경력 사항</span>
                            <span className="value">{expert.experienceYears}년</span>
                        </div>

                        <button className="btn-primary-modern" onClick={() => setShowModal(true)}>
                            인터뷰 요청하기
                        </button>
                        <button className="btn-outline-modern">이력서 다운로드</button>
                    </div>

                    <div className="small-card-modern" style={{ marginTop: '20px' }}>
                        <h4>보안 및 신뢰도 검증</h4>
                        <p>이 전문가는 당사의 엄격한 신원 확인 및 코드 품질 검증 프로세스를 통과했습니다.</p>
                        <div style={{ color: 'var(--success)', fontWeight: '700', fontSize: '14px', marginTop: '10px' }}>
                            Wishket DirectSourcing 검증 완료 ✓
                        </div>
                    </div>
                </aside>
            </div>

            {showModal && (
                <div className="modal-overlay-modern" onClick={() => setShowModal(false)}>
                    <div className="modal-content-modern" onClick={e => e.stopPropagation()}>
                        {!submitted ? (
                            <>
                                <h2>인터뷰 요청하기</h2>
                                <p>전문가와 인터뷰를 위한 상세 정보를 입력해 주세요.</p>
                                <form className="modern-form" onSubmit={handleSubmit}>
                                    <div className="input-group">
                                        <label>프로젝트 정보</label>
                                        <input type="text" placeholder="프로젝트 명 또는 간략한 정보를 입력하세요" required />
                                    </div>
                                    <div className="input-group">
                                        <label>인터뷰 요청 일자</label>
                                        <input type="date" required />
                                    </div>
                                    <div className="input-group">
                                        <label>인터뷰 장소</label>
                                        <input type="text" placeholder="오프라인 시 장소 또는 온라인 링크 주소" required />
                                    </div>
                                    <button type="submit" className="btn-submit-modern">인터뷰 요청 보내기</button>
                                </form>
                            </>
                        ) : (
                            <div className="success-state-modern" style={{ textAlign: 'center', padding: '20px 0' }}>
                                <div className="success-illustration">
                                    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="60" cy="60" r="50" fill="#E8F5E9" />
                                        <path d="M40 60L53.3333 73.3333L80 46.6667" stroke="#4CAF50" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                                        <circle cx="25" cy="30" r="4" fill="#81C784" />
                                        <circle cx="95" cy="40" r="5" fill="#A5D6A7" />
                                        <circle cx="35" cy="90" r="3" fill="#C8E6C9" />
                                        <path d="M100 80L105 85M100 85L105 80" stroke="#81C784" strokeWidth="2" strokeLinecap="round" />
                                    </svg>
                                </div>
                                <h2>요청이 완료되었습니다.</h2>
                                <p>위시켓 매니저가 30분 이내로 일정 확인하여 전화드릴 예정입니다.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExpertDetail;
