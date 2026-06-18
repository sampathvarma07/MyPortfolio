const navToggle = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');
const scrollTop = document.getElementById('scroll-top');
const pageLoader = document.getElementById('page-loader');
const revealElements = document.querySelectorAll('.reveal');
const typingTitle = document.getElementById('typing-title');
const navLinks = document.querySelectorAll('.nav-link');
const downloadCvButton = document.getElementById('download-cv');
const contactForm = document.getElementById('contact-form');
const resumeTemplate = document.getElementById('resume-template');

const portfolioData = {
  name: 'MUDUNURI SAMPATH RAMAKUMAR VARMA',
  titles: ['Full Stack Developer', 'AI Engineer', 'Software Developer', 'Student'],
  photo: 'profiledefault.png',
  email: 'sampathvarma07@gmail.com',
  phone: '9989682777',
  location: 'Andhra Pradesh, India',
  github: 'https://github.com/sampathvarma07',
  about:
    'Motivated and detail-oriented aspiring software developer with a strong foundation in programming, problem-solving, and modern web technologies. Seeking an opportunity to apply my technical skills in a professional environment, contribute to impactful projects, and continuously grow as a software engineer while delivering value to the organization.',
  skills: {
    languages: ['Java', 'Python', 'C'],
    frontend: ['HTML', 'React'],
    backend: ['Node.js', 'FastAPI', 'Spring Boot'],
    databases: ['MySQL', 'PostgreSQL', 'MongoDB'],
    tools: ['PGAdmin', 'Spring Boot'],
  },
  projects: [
    {
      title: 'AI Resume Analyzer',
      description:
        'Developed an AI-powered web application that analyzes resumes, identifies missing skills, and provides personalized suggestions to improve job readiness. The system compares resumes against job descriptions and generates detailed feedback.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI API'],
    },
    {
      title: 'Smart Attendance Management System',
      description:
        'Built a web-based attendance management platform that allows administrators and faculty to manage student attendance, generate reports, and track attendance statistics in real time.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Bootstrap'],
    },
    {
      title: 'Personal Finance Tracker',
      description:
        'Created a responsive finance tracking application that helps users monitor expenses, categorize transactions, visualize spending patterns, and maintain monthly budgets.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Chart.js'],
    },
  ],
  education: [
    {
      title: 'Intermediate (MPC)',
      institution: 'Tirumala Junior College',
      years: '2023–2025',
      score: '96.6%',
    },
    {
      title: 'Secondary School Certificate (SSC)',
      institution: 'Sri Chaitanya Techno School',
      years: '2023',
      score: '92.5%',
    },
  ],
};

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingTitle) return;
  const currentText = portfolioData.titles[titleIndex];
  if (!isDeleting) {
    typingTitle.textContent = currentText.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    typingTitle.textContent = currentText.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % portfolioData.titles.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? 70 : 100);
}

function buildResumeTemplate() {
  if (!resumeTemplate) return;

  const skillsHtml = Object.entries(portfolioData.skills)
    .map(
      ([section, items]) =>
        `<div class="resume-section"><h3>${section.replace(/^(.)/, (match) => match.toUpperCase())}</h3><ul>${items
          .map((skill) => `<li>${skill}</li>`)
          .join('')}</ul></div>`
    )
    .join('');

  const projectsHtml = portfolioData.projects
    .map(
      (project) =>
        `<div class="resume-section"><h3>${project.title}</h3><p>${project.description}</p><div class="resume-tag">${project.technologies
          .map((tech) => `<span>${tech}</span>`)
          .join('')}</div></div>`
    )
    .join('');

  const educationHtml = portfolioData.education
    .map(
      (item) =>
        `<div class="resume-section"><h3>${item.title}</h3><p>${item.institution}</p><p>${item.years} · Percentage: ${item.score}</p></div>`
    )
    .join('');

  resumeTemplate.innerHTML = `
    <div class="resume-page">
      <aside class="resume-sidebar">
        <div class="resume-photo-frame">
          <img src="${portfolioData.photo}" alt="Profile photo of ${portfolioData.name}" crossorigin="anonymous" />
        </div>
        <h3>Contact</h3>
        <ul>
          <li><strong>Email:</strong> ${portfolioData.email}</li>
          <li><strong>Phone:</strong> ${portfolioData.phone}</li>
          <li><strong>Location:</strong> ${portfolioData.location}</li>
          <li><strong>GitHub:</strong> ${portfolioData.github}</li>
        </ul>
        <h3>Technical Skills</h3>
        ${skillsHtml}
      </aside>
      <main class="resume-main">
        <header class="resume-header">
          <h1>${portfolioData.name}</h1>
          <p>${portfolioData.titles.join(' • ')}</p>
        </header>
        <section class="resume-section">
          <h3>Career Objective</h3>
          <p>${portfolioData.about}</p>
        </section>
        <section class="resume-section">
          <h3>Projects</h3>
          ${projectsHtml}
        </section>
        <section class="resume-section">
          <h3>Education</h3>
          ${educationHtml}
        </section>
      </main>
    </div>
  `;
}

function handleNavToggle() {
  const isOpen = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
}

function updateActiveNav() {
  const position = window.scrollY;
  document.querySelectorAll('section[id]').forEach((section) => {
    const top = section.offsetTop - 140;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const isActive = position >= top && position < top + height;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}` && isActive);
    });
  });
}

function handleScroll() {
  const position = window.scrollY;
  scrollTop.classList.toggle('visible', position > 520);
  updateActiveNav();
}

function revealOnScroll() {
  revealElements.forEach((element) => {
    const top = element.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      element.classList.add('active');
    }
  });
}

function animateSkillBars() {
  document.querySelectorAll('.progress span').forEach((bar) => {
    const target = bar.getAttribute('data-progress') || '0%';
    bar.style.width = target;
  });
}

function setCurrentYear() {
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

function handleFormSubmit(event) {
  event.preventDefault();
  const button = event.target.querySelector('button[type="submit"]');
  if (button) {
    button.textContent = 'Message Sent';
    setTimeout(() => {
      button.textContent = 'Send Message';
    }, 1800);
  }
  event.target.reset();
}

function waitForImageLoad(image) {
  return new Promise((resolve) => {
    if (!image) {
      resolve(false);
      return;
    }
    if (image.complete && image.naturalWidth) {
      resolve(true);
      return;
    }
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
  });
}

function loadExternalScript(src) {
  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector(`script[src="${src}"]`);
    if (existingScript) {
      if (existingScript.dataset.loaded === 'true') {
        resolve();
        return;
      }
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.src = src;
    script.onload = () => {
      script.dataset.loaded = 'true';
      resolve();
    };
    script.onerror = () => {
      script.dataset.failed = 'true';
      reject(new Error(`Failed to load script: ${src}`));
    };
    document.head.appendChild(script);
  });
}

async function ensurePdfLibraries() {
  if (typeof window === 'undefined') {
    return { html2canvasLib: null, jsPdfLib: null };
  }

  let html2canvasLib = window.html2canvas || (typeof html2canvas !== 'undefined' ? html2canvas : null);
  let jsPdfLib = window.jspdf?.jsPDF || window.jsPDF || (typeof jsPDF !== 'undefined' ? jsPDF : null);

  if (!html2canvasLib) {
    await loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js').catch(() => {});
    html2canvasLib = window.html2canvas || (typeof html2canvas !== 'undefined' ? html2canvas : null);
  }

  if (!jsPdfLib) {
    await loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js').catch(() => {});
    jsPdfLib = window.jspdf?.jsPDF || window.jsPDF || (typeof jsPDF !== 'undefined' ? jsPDF : null);
  }

  return { html2canvasLib, jsPdfLib };
}

async function generateResumePdf() {
  const { html2canvasLib: h2c, jsPdfLib: jsPDFLib } = await ensurePdfLibraries();
  
  if (!h2c) {
    console.error('html2canvas library failed to load from CDN');
    console.log('window keys containing canvas:', Object.keys(window).filter(k => k.toLowerCase().includes('canvas')));
    alert('PDF generation failed: html2canvas library is not available.\n\nTry refreshing the page or checking your internet connection.');
    return;
  }

  if (!jsPDFLib) {
    console.error('jsPDF library failed to load from CDN');
    alert('PDF generation failed: jsPDF library is not available.\n\nTry refreshing the page or checking your internet connection.');
    return;
  }

  if (!resumeTemplate) {
    console.error('Resume template container is missing.');
    alert('PDF generation failed: resume template missing.');
    return;
  }

  const imageElement = resumeTemplate.querySelector('img');
  const imageLoaded = await waitForImageLoad(imageElement);
  if (!imageLoaded) {
    console.error('Resume profile image failed to load.');
    alert('PDF generation failed: profile image could not be loaded.');
    return;
  }

  const originalStyles = {
    position: resumeTemplate.style.position,
    left: resumeTemplate.style.left,
    top: resumeTemplate.style.top,
    zIndex: resumeTemplate.style.zIndex,
    opacity: resumeTemplate.style.opacity,
    visibility: resumeTemplate.style.visibility,
  };

  resumeTemplate.style.position = 'absolute';
  resumeTemplate.style.left = '-9999px';
  resumeTemplate.style.top = '-9999px';
  resumeTemplate.style.zIndex = '-1';
  resumeTemplate.style.opacity = '1';
  resumeTemplate.style.visibility = 'visible';

  try {
    const canvas = await h2c(resumeTemplate, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      scrollY: -window.scrollY,
    });

    const imgData = canvas.toDataURL('image/jpeg', 1.0);
    const doc = new jsPDFLib({ unit: 'pt', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const imgProps = doc.getImageProperties(imgData);
    const ratio = imgProps.width / pageWidth;
    const imgHeight = imgProps.height / ratio;

    doc.addImage(imgData, 'JPEG', 0, 0, pageWidth, imgHeight);
    doc.save('Sampath_Varma_Resume.pdf');
  } catch (error) {
    console.error('Resume PDF generation error:', error);
    alert('PDF generation failed. Please check the console for details.');
  } finally {
    resumeTemplate.style.position = originalStyles.position;
    resumeTemplate.style.left = originalStyles.left;
    resumeTemplate.style.top = originalStyles.top;
    resumeTemplate.style.zIndex = originalStyles.zIndex;
    resumeTemplate.style.opacity = originalStyles.opacity;
    resumeTemplate.style.visibility = originalStyles.visibility;
  }
}

function initialize() {
  buildResumeTemplate();
  typeEffect();
  animateSkillBars();
  revealOnScroll();
  setCurrentYear();
}

navToggle?.addEventListener('click', handleNavToggle);
scrollTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
contactForm?.addEventListener('submit', handleFormSubmit);
downloadCvButton?.addEventListener('click', generateResumePdf);
window.addEventListener('scroll', () => {
  handleScroll();
  revealOnScroll();
});
window.addEventListener('load', () => {
  initialize();
  setTimeout(() => pageLoader?.remove(), 700);
});
