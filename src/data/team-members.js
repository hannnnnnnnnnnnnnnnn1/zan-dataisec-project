const asset = path => `${import.meta.env.BASE_URL}${path}`;

export const teamMembers = [
  { name: '黎芷伶', role: 'MARKET ANALYSIS', id: 'ZAN-02', image: asset('assets/team/team-06-cutout.png'), note: '市場研究不是找答案，而是慢慢理解使用者真正面對的情境與選擇。', work: ['MARKET RESEARCH', 'USER INSIGHT'] },
  { name: '薛凱心', role: 'REQUIREMENT ANALYSIS', id: 'ZAN-04', image: asset('assets/team/team-04-cutout.png'), note: '需求分析的關鍵，是在不同角色的說法之間，找到真正需要被解決的問題。', work: ['REQUIREMENT MAP', 'SCENARIO STUDY'] },
  { name: '陳祉妘', role: 'PROMOTION STRATEGY', id: 'ZAN-07', image: asset('assets/team/team-03-cutout.png'), note: '把專案的價值帶到對的場域，讓研究、設計與成果能持續被看見。', work: ['PROMOTION PLAN', 'EXHIBITION STORY'] },
  { name: '莊雅涵', role: 'PM / UI / UX DESIGN', id: 'ZAN-01', image: asset('assets/team/team-01-cutout.png'), note: '從企業需求出發，把每一次討論整理成清楚、可被理解的使用流程，讓跨域合作有共同前進的方向。', work: ['PROJECT DIRECTION', 'UI / UX FLOW'] },
  { name: '成婕瑄', role: 'MARKETING', id: 'ZAN-06', image: asset('assets/team/team-05-cutout.png'), note: '好的溝通從理解受眾開始，讓複雜的資安服務也能被清楚地看見與理解。', work: ['BRAND MESSAGE', 'CONTENT STRATEGY'] },
  { name: '陳喻楷', role: 'BUSINESS MODEL ANALYSIS', id: 'ZAN-03', image: asset('assets/team/chen-yukai.png'), note: '把研究結果化為可執行的方案，讓產品價值、使用情境與商業模式彼此連結。', work: ['BUSINESS MODEL', 'SERVICE PLAN'] },
  { name: '陳品瑄', role: 'TECHNICAL', id: 'ZAN-05', image: asset('assets/team/team-07-cutout.png'), note: '技術規劃不只關於架構，也關於讓服務在安全與可用之間保持平衡。', work: ['CLOUD ARCHITECTURE', 'DATA PROTECTION'] },
];
