import { useEffect, useMemo, useState } from 'react';
import profile from './data/profile.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  // Разделы строятся из данных: если в profile.js нет опыта или проектов,
  // соответствующий раздел и пункт меню просто не показываются.
  const sections = useMemo(() => {
    const list = [
      { id: 'home', label: 'Главная', icon: 'home' },
      { id: 'about', label: 'Обо мне', icon: 'user' },
      { id: 'skills', label: 'Навыки', icon: 'layers' },
    ];
    if (profile.experience?.length) list.push({ id: 'experience', label: 'Опыт', icon: 'briefcase' });
    if (profile.projects?.length) list.push({ id: 'projects', label: 'Проекты', icon: 'grid' });
    list.push({ id: 'contact', label: 'Контакты', icon: 'mail' });
    return list;
  }, []);

  const [active, setActive] = useState('home');

  // IntersectionObserver вместо обработчика scroll: браузер сам сообщает,
  // какой раздел на экране, и прокрутка остаётся плавной на любом устройстве.
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <>
      <a className="skip-link" href="#main">Перейти к содержимому</a>
      <Header profile={profile} sections={sections} active={active} />
      <main id="main">
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills profile={profile} />
        {profile.experience?.length > 0 && <Experience items={profile.experience} />}
        {profile.projects?.length > 0 && <Projects items={profile.projects} />}
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </>
  );
}
