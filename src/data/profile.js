// =====================================================================
// Все тексты, ссылки и фото сайта — только в этом файле.
// Чтобы что-то поменять на сайте, достаточно отредактировать его.
// =====================================================================

const profile = {
  name: 'Shahrom',
  surname: 'Sharipov',
  fullName: 'Shahrom Sharipov',
  role: 'Backend-разработчик на C# и .NET',
  lead: 'Создаю надёжные серверные приложения и Web API на ASP.NET Core — быстрые, понятные и готовые к нагрузке.',
  location: 'Душанбе, Таджикистан',

  photo: {
    src: '/images/IMG_1413.PNG',
    webp: '/images/optimized/shahrom.webp',
    alt: 'Shahrom Sharipov',
    width: 1125,
    height: 2216,
  },

  cv: {
    href: '/images/CV/Shahrom_CV.pdf',
    fileName: 'CV_Sharipov_Shahrom.pdf',
  },

  about: [
    'Меня зовут Shahrom, я backend-разработчик на C# с трёхлетним опытом создания серверных приложений.',
    'Мне нравится решать сложные задачи, оптимизировать производительность и создавать надёжные сервисы, на которые можно положиться.',
  ],

  facts: [
    { label: 'Опыт', value: '3 года' },
    { label: 'Возраст', value: '21' },
    { label: 'Основной стек', value: '.NET' },
  ],

  skills: [
    { group: 'Backend', items: ['C#', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'REST API', 'SQL Server'] },
    { group: 'Вёрстка', items: ['HTML', 'CSS'] },
    { group: 'Операционные системы', items: ['Windows'] },
  ],

  focusTitle: 'Технологии, с которыми работаю',
  focus: [
    { area: 'Backend', name: 'C#', text: 'ASP.NET Core, Entity Framework, REST API, SQL Server' },
    { area: 'Frontend', name: 'JS', text: 'React, JavaScript, HTML5, CSS3, адаптивная вёрстка' },
    { area: 'Mobile', name: 'Flutter', text: 'Dart, Flutter, iOS и Android, Material Design' },
  ],

  experience: [
    {
      company: 'Finca.tj',
      role: '.NET-разработчик, полный рабочий день',
      meta: 'Душанбе, Таджикистан, работа в офисе',
      period: 'Январь 2026 — настоящее время',
      current: true,
    },
    {
      company: 'Payvand.tj',
      role: '.NET-разработчик, полный рабочий день',
      meta: 'Душанбе, Таджикистан, работа в офисе',
      period: 'Январь 2024 — декабрь 2025',
    },
  ],

  projects: [],

  contactLead: 'Открыт к интересным backend-проектам. Напишите удобным способом — отвечу быстро.',
  contacts: {
    email: 'shahrom909050409@gmail.com',
    links: [
      { icon: 'telegram', name: 'Telegram', handle: '@Shahrom_Sharipov', url: 'https://t.me/Shahrom_Sharipov' },
      { icon: 'github', name: 'GitHub', handle: '@shahrom123', url: 'https://github.com/shahrom123' },
      { icon: 'linkedin', name: 'LinkedIn', handle: 'Shahrom Sharipov', url: 'https://www.linkedin.com/in/shahrom-sharipov-179344271/' },
    ],
  },
};

export default profile;
