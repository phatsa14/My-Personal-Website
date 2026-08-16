import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const translations = {
  en: {
    language: 'Language', home: 'Home', about: 'About', experience: 'Experience', skills: 'Skills', projects: 'Projects', education: 'Education', journey: 'Journey', goals: 'Goals', content: 'Content', contact: 'Contact',
    title: 'IT & Systems | Data | Logistics Technology', summary: 'A personal brand built around practical learning and steady progress.', explore: 'Explore My Journey', viewProjects: 'View My Projects', downloadCv: 'Download CV',
    aboutTitle: 'About Me', aboutIntro: 'I’m interested in how technology connects with real work: systems, data, business processes, logistics technology, automation, continuous learning, and personal development.',
    experienceTitle: 'Professional Experience', skillsTitle: 'Technical Skills', projectsTitle: 'Project Portfolio', educationTitle: 'Education & Training', journeyTitle: 'My Journey', goalsTitle: "Where I’m Going", contentTitle: 'Beyond Work', contactTitle: 'Let’s Connect',
    profile: 'Profile', workExperience: 'Work Experience', languages: 'Languages', savePdf: 'Save PDF', backToWebsite: 'Back to Website', contactInfo: 'Contact Information', name: 'Name', subject: 'Subject', message: 'Message', send: 'Send Message', skillsLabel: 'Skills', computer: 'Computer', certificates: 'Certificates', majorProjects: 'Major Projects', relevantSkills: 'Relevant Skills', lightMode: 'Light mode', darkMode: 'Dark mode',
  },
  km: {
    language: 'ភាសា', home: 'ទំព័រដើម', about: 'អំពីខ្ញុំ', experience: 'បទពិសោធន៍', skills: 'ជំនាញ', projects: 'គម្រោង', education: 'ការអប់រំ', journey: 'ដំណើររបស់ខ្ញុំ', goals: 'គោលដៅ', content: 'ខ្លឹមសារ', contact: 'ទំនាក់ទំនង',
    title: 'IT និងប្រព័ន្ធ | ទិន្នន័យ | បច្ចេកវិទ្យាភស្តុភារ', summary: 'ម៉ាកផ្ទាល់ខ្លួនដែលផ្តោតលើការរៀនសូត្រជាក់ស្តែង និងការរីកចម្រើនជាបន្តបន្ទាប់។', explore: 'ស្វែងយល់ពីដំណើររបស់ខ្ញុំ', viewProjects: 'មើលគម្រោងរបស់ខ្ញុំ', downloadCv: 'ទាញយក CV',
    aboutTitle: 'អំពីខ្ញុំ', aboutIntro: 'ខ្ញុំចាប់អារម្មណ៍លើរបៀបដែលបច្ចេកវិទ្យាភ្ជាប់ជាមួយការងារពិតប្រាកដ៖ ប្រព័ន្ធ ទិន្នន័យ ដំណើរការអាជីវកម្ម បច្ចេកវិទ្យាភស្តុភារ ស្វ័យប្រវត្តិកម្ម និងការរៀនសូត្រជាបន្តបន្ទាប់។',
    experienceTitle: 'បទពិសោធន៍ការងារ', skillsTitle: 'ជំនាញបច្ចេកទេស', projectsTitle: 'ស្នាដៃគម្រោង', educationTitle: 'ការអប់រំ និងការបណ្តុះបណ្តាល', journeyTitle: 'ដំណើររបស់ខ្ញុំ', goalsTitle: 'ទិសដៅរបស់ខ្ញុំ', contentTitle: 'លើសពីការងារ', contactTitle: 'តោះទាក់ទងគ្នា',
    profile: 'ប្រវត្តិរូប', workExperience: 'បទពិសោធន៍ការងារ', languages: 'ភាសា', savePdf: 'រក្សាទុកជា PDF', backToWebsite: 'ត្រឡប់ទៅគេហទំព័រ', contactInfo: 'ព័ត៌មានទំនាក់ទំនង', name: 'ឈ្មោះ', subject: 'ប្រធានបទ', message: 'សារ', send: 'ផ្ញើសារ', skillsLabel: 'ជំនាញ', computer: 'កុំព្យូទ័រ', certificates: 'វិញ្ញាបនបត្រ', majorProjects: 'គម្រោងសំខាន់ៗ', relevantSkills: 'ជំនាញពាក់ព័ន្ធ', lightMode: 'របៀបភ្លឺ', darkMode: 'របៀបងងឹត',
  },
  zh: {
    language: '语言', home: '主页', about: '关于我', experience: '经历', skills: '技能', projects: '项目', education: '教育', journey: '我的历程', goals: '目标', content: '内容', contact: '联系',
    title: 'IT 与系统｜数据｜物流技术', summary: '以实用学习和稳步成长为核心的个人品牌。', explore: '探索我的历程', viewProjects: '查看我的项目', downloadCv: '下载简历',
    aboutTitle: '关于我', aboutIntro: '我关注技术如何服务于实际工作：系统、数据、业务流程、物流技术、自动化、持续学习和个人成长。',
    experienceTitle: '工作经历', skillsTitle: '技术技能', projectsTitle: '项目作品集', educationTitle: '教育与培训', journeyTitle: '我的历程', goalsTitle: '我的发展方向', contentTitle: '工作之外', contactTitle: '联系我',
    profile: '个人简介', workExperience: '工作经历', languages: '语言', savePdf: '保存 PDF', backToWebsite: '返回网站', contactInfo: '联系信息', name: '姓名', subject: '主题', message: '留言', send: '发送消息', skillsLabel: '技能', computer: '计算机', certificates: '证书', majorProjects: '主要项目', relevantSkills: '相关技能', lightMode: '浅色模式', darkMode: '深色模式',
  },
};

const LocaleContext = createContext(null);
export const localeOptions = [{ code: 'en', label: 'EN' }, { code: 'km', label: 'ខ្មែរ' }, { code: 'zh', label: '中文' }];

export function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(() => localStorage.getItem('locale') || 'en');
  useEffect(() => { localStorage.setItem('locale', locale); document.documentElement.lang = locale; }, [locale]);
  const value = useMemo(() => ({ locale, setLocale, t: (key) => translations[locale][key] || translations.en[key] || key }), [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
export const useLocale = () => useContext(LocaleContext);
