import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { EXPERTS, CATEGORIES } from '../data/mockData';
import { Icon } from '../components/Icons';
import '../styles/ExpertList.css';

const ExpertList = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const categoryId = queryParams.get('cat');

    const selectedCategory = CATEGORIES.find(c => c.id === categoryId);

    const filteredExperts = categoryId
        ? EXPERTS.filter(e => {
            const cat = CATEGORIES.find(c => c.id === categoryId);
            return cat ? e.category === cat.name : false;
        })
        : EXPERTS;

    return (
        <div className="list-container">
            <div className="list-header-row">
                <div className="list-header-info">
                    <h1>{selectedCategory ? `${selectedCategory.name} 소싱리스트` : 'IT프리랜서 소싱리스트'}</h1>
                    <p>{selectedCategory ? selectedCategory.description : '2026년 9월 프로젝트 매칭 결과'}</p>
                </div>
                <button className="btn-add-expert" onClick={() => navigate('/')}>+ 요청 등록</button>
            </div>

            <div className="list-card">
                <div className="table-controls">
                    <div className="show-entries">
                        총 <span>10</span>개씩 보기
                    </div>
                    <div className="table-filters">
                        <button className="ctrl-btn">⚡ 필터</button>
                        <button className="ctrl-btn date-picker">📅 2026년 9월</button>
                    </div>
                </div>

                <div className="table-wrapper">
                    <table className="expert-table">
                        <thead>
                            <tr>
                                <th style={{ width: '50px' }}><input type="checkbox" /></th>
                                <th>파트너 ID</th>
                                <th>핵심 기술</th>
                                <th>경력</th>
                                <th>투입일정</th>
                                <th>레퍼런스 체크</th>
                                <th>대기업 경험</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredExperts.map((expert) => (
                                <tr key={expert.id} onClick={() => navigate(`/expert/${expert.id}`)}>
                                    <td><input type="checkbox" onClick={e => e.stopPropagation()} /></td>
                                    <td>
                                        <div className="user-cell">
                                            <div className="user-avatar-sm" style={{ background: `hsl(${Math.random() * 360}, 70%, 80%)` }}>
                                                {expert.name[0]}
                                            </div>
                                            <div className="user-info">
                                                <div className="user-name">{expert.id}</div>
                                                <div className="user-id">{expert.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="skill-tags-v2">
                                            {expert.skills.slice(0, 3).map(skill => (
                                                <span key={skill} className="skill-pill">{skill}</span>
                                            ))}
                                            {expert.skills.length > 3 && (
                                                <span className="plus-pill">+{expert.skills.length - 3}</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="experience-cell">{expert.experienceYears}년</td>
                                    <td>
                                        <span className={`availability-pill ${expert.availability === '즉시 가능' ? 'immediate' :
                                            expert.availability === '2주 이내' ? 'two-weeks' :
                                                expert.availability === '1개월 이내' ? 'one-month' : 'negotiable'
                                            }`}>
                                            {expert.availability}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="status-icon-cell">
                                            {expert.hasReference ?
                                                <Icon name="SuccessCheck" size={20} color="#00BA9A" /> :
                                                <div className="icon-circle muted">✕</div>
                                            }
                                        </div>
                                    </td>
                                    <td>
                                        <div className="status-icon-cell">
                                            {expert.majorSiExperience ?
                                                <Icon name="Building" size={20} color="#4A72FF" /> :
                                                <span className="text-dash">-</span>
                                            }
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="table-footer">
                    <div className="showing-text">전체 {filteredExperts.length}건 중 1-{filteredExperts.length} 표기</div>
                    <div className="pagination">
                        <button className="page-btn">이전</button>
                        <button className="page-btn active">1</button>
                        <button className="page-btn">2</button>
                        <button className="page-btn">3</button>
                        <button className="page-btn">다음</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExpertList;
