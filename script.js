const imageSources = {
  "hero-coding-institute.svg": "Google_Flow_Images/coding-computer-lab.webp",
  "coding-institute-about.svg": "Google_Flow_Images/coding-institute-about.webp",
  "programming-classroom.svg": "Google_Flow_Images/programming-classroom.webp",
  "coding-computer-lab.svg": "Google_Flow_Images/coding-computer-lab.webp",
  "python-training.svg": "Google_Flow_Images/python-training.webp",
  "java-training.svg": "Google_Flow_Images/java-training.webp",
  "web-development.svg": "Google_Flow_Images/web-development.webp",
  "frontend-development.svg": "Google_Flow_Images/frontend-development.webp",
  "backend-development.svg": "Google_Flow_Images/backend-development.webp",
  "fullstack-development.svg": "Google_Flow_Images/fullstack-development.webp",
  "javascript-training.svg": "Google_Flow_Images/javascript-training.webp",
  "sql-database-training.svg": "Google_Flow_Images/sql-database-training.webp",
  "student-coding.svg": "Google_Flow_Images/student-coding.webp",
  "student-project-01.svg": "Google_Flow_Images/student-project-01.webp",
  "student-project-02.svg": "Google_Flow_Images/student-project-02.webp",
  "student-project-03.svg": "Google_Flow_Images/student-project-03.webp",
  "student-project-04.svg": "Google_Flow_Images/student-project-04.webp",
  "portfolio-website-project.svg": "Google_Flow_Images/portfolio-website-project.webp",
  "task-management-project.svg": "Google_Flow_Images/task-management-project.webp",
  "interview-preparation.svg": "Google_Flow_Images/student-coding.webp"
};

const courses = [
  { title: "Python Programming", category: "Programming", level: "Beginner friendly", duration: "10 weeks", image: "python-training.svg", icon: "Py", description: "Start with clear fundamentals, then use Python to solve practical problems.", href: "python-programming.html" },
  { title: "Java Programming", category: "Programming", level: "Beginner friendly", duration: "12 weeks", image: "java-training.svg", icon: "Ja", description: "Learn object-oriented programming and build a strong Java foundation.", href: "java-programming.html" },
  { title: "C Programming", category: "Programming", level: "Beginner friendly", duration: "8 weeks", image: "coding-computer-lab.svg", icon: "C", description: "Understand core programming logic, data types, functions, and memory.", href: "courses.html#c-programming" },
  { title: "C++ Programming", category: "Programming", level: "Beginner to intermediate", duration: "10 weeks", image: "coding-computer-lab.svg", icon: "C++", description: "Explore structured and object-oriented programming with C++.", href: "courses.html#cpp-programming" },
  { title: "Web Development", category: "Web", level: "Beginner friendly", duration: "14 weeks", image: "web-development.svg", icon: "</>", description: "Create responsive websites with HTML, CSS, JavaScript, and web basics.", href: "web-development.html" },
  { title: "Frontend Development", category: "Web", level: "Beginner to intermediate", duration: "12 weeks", image: "frontend-development.svg", icon: "UI", description: "Build accessible, responsive interfaces and interactive web experiences.", href: "frontend-development.html" },
  { title: "Backend Development", category: "Web", level: "Intermediate", duration: "14 weeks", image: "backend-development.svg", icon: "{ }", description: "Understand server-side logic, APIs, data handling, and application structure.", href: "backend-development.html" },
  { title: "Full Stack Development", category: "Web", level: "Intermediate", duration: "20 weeks", image: "fullstack-development.svg", icon: "FS", description: "Connect frontend and backend skills in complete web application demos.", href: "full-stack-development.html" },
  { title: "JavaScript Development", category: "Programming", level: "Beginner to intermediate", duration: "10 weeks", image: "javascript-training.svg", icon: "JS", description: "Bring web pages to life with modern JavaScript and browser APIs.", href: "javascript.html" },
  { title: "SQL and Database Fundamentals", category: "Data", level: "Beginner friendly", duration: "6 weeks", image: "sql-database-training.svg", icon: "DB", description: "Model data and write useful queries to retrieve and update information.", href: "sql-databases.html" },
  { title: "Data Structures and Algorithms", category: "Programming", level: "Intermediate", duration: "12 weeks", image: "student-coding.svg", icon: "DS", description: "Practice structured problem solving with common data structures and algorithms.", href: "courses.html#data-structures" },
  { title: "Software Testing Fundamentals", category: "Career skills", level: "Beginner friendly", duration: "6 weeks", image: "interview-preparation.svg", icon: "QA", description: "Learn test thinking, test cases, and practical quality assurance basics.", href: "courses.html#software-testing" }
];

const paths = [
  { title: "Beginner Programmer", icon: "01", tags: ["Programming basics", "Problem solving", "Python or C", "Mini project"], color: "mint" },
  { title: "Frontend Developer", icon: "02", tags: ["HTML & accessibility", "CSS & responsive design", "JavaScript", "Portfolio website"], color: "lavender" },
  { title: "Backend Developer", icon: "03", tags: ["Programming foundations", "Server-side concepts", "APIs & databases", "Service demo"], color: "blue" },
  { title: "Full Stack Developer", icon: "04", tags: ["Frontend foundations", "JavaScript", "Backend & SQL", "Full application demo"], color: "peach" },
  { title: "Python Developer", icon: "05", tags: ["Python fundamentals", "Functions & modules", "Data handling", "Python mini project"], color: "yellow" },
  { title: "Java Developer", icon: "06", tags: ["Java fundamentals", "Object-oriented design", "Collections & SQL", "Management system demo"], color: "rose" }
];

const projects = [
  { title: "Personal Portfolio Website", category: "Web", image: "portfolio-website-project.svg", description: "A responsive personal profile with project cards and a simple contact section.", tools: "HTML · CSS · JavaScript" },
  { title: "Responsive Business Website", category: "Web", image: "student-project-01.svg", description: "A fictional small-business landing page designed for different screen sizes.", tools: "HTML · CSS · Responsive design" },
  { title: "Weather Dashboard", category: "JavaScript", image: "student-project-02.svg", description: "A weather interface demo focused on displaying sample conditions and forecasts.", tools: "JavaScript · UI states · CSS" },
  { title: "Task Management App", category: "JavaScript", image: "task-management-project.svg", description: "A task board concept with clear status groups and a focused interaction flow.", tools: "JavaScript · DOM · CSS" },
  { title: "Student Management System", category: "Python", image: "student-project-03.svg", description: "A fictional record management exercise using structured program logic.", tools: "Python · SQL concepts" },
  { title: "E-commerce Frontend Demo", category: "Web", image: "student-project-04.svg", description: "A storefront interface concept with product cards and a shopping flow.", tools: "HTML · CSS · JavaScript" }
];

const faqs = [
  ["Do I need prior coding experience?", "No. Several learning options are designed for beginners, and we introduce core concepts step by step."],
  ["How are classes delivered?", "Demo learning modes include instructor-led online and in-person sessions. Ask us about the current schedule."],
  ["Will I build projects during a course?", "Courses include guided exercises and illustrative mini-projects that help you practise the topics covered."],
  ["Are jobs or placements guaranteed?", "No. Career preparation is intended to support your learning; employment, placements, and salaries are not guaranteed."],
  ["Can I ask questions before enrolling?", "Absolutely. Send an enquiry with your interests and our demo training team can share more information."]
];

const courseDetails = {
  "python-programming": ["Python Programming", "Learn to turn programming ideas into readable, practical Python code.", ["Write clear Python statements and work with core data types.", "Use conditions, loops, functions, and collections.", "Organize a small program and reason about common errors."], ["Getting started & variables", "Conditions and repetition", "Functions and collections", "Files, errors & modules", "Guided mini project"], "A command-line study planner or personal expense tracker."],
  "java-programming": ["Java Programming", "Build a dependable foundation in Java through concepts, coding practice, and small demos.", ["Understand Java syntax and object-oriented thinking.", "Work with classes, collections, and exceptions.", "Organize a small application into readable components."], ["Java setup & syntax", "Types, conditions & loops", "Classes and objects", "Collections & exceptions", "Application mini project"], "A simple library catalogue or student record manager."],
  "web-development": ["Web Development", "Learn how the web works and create responsive pages with practical frontend foundations.", ["Structure content with semantic HTML.", "Style layouts for a range of screen sizes.", "Add useful browser interactions with JavaScript."], ["Web foundations & HTML", "CSS layouts and responsive design", "JavaScript essentials", "Forms and accessibility", "Multi-page website project"], "A responsive informational website for a fictional local service."],
  "frontend-development": ["Frontend Development", "Design and build thoughtful, responsive user interfaces for the web.", ["Create accessible page structure and reusable visual patterns.", "Build responsive layouts with CSS.", "Use JavaScript to manage interface interactions."], ["Semantic HTML", "CSS and layout systems", "Responsive interface design", "JavaScript and the DOM", "Portfolio interface project"], "A polished portfolio or interactive course catalogue."],
  "backend-development": ["Backend Development", "Explore the building blocks behind web applications with server-side and data concepts.", ["Understand client/server communication.", "Explore API design and data validation.", "Practise database concepts and application structure."], ["Backend foundations", "Request and response concepts", "API and validation basics", "SQL and data modelling", "Service design demo"], "A fictional course enquiry service design with sample data."],
  "full-stack-development": ["Full Stack Development", "Connect user-facing pages with backend concepts through a guided application journey.", ["Understand how frontend and backend responsibilities fit together.", "Create responsive interfaces and interactive flows.", "Plan a data-backed application demo."], ["HTML, CSS & responsive design", "JavaScript essentials", "APIs and backend concepts", "SQL and data modelling", "Full application demo"], "A learning tracker interface with a sample data workflow."],
  "javascript": ["JavaScript Development", "Learn the language of interactive websites through small experiments and useful UI projects.", ["Use variables, functions, arrays, and objects.", "Work with the DOM and browser events.", "Build interactions with clear, maintainable code."], ["Language fundamentals", "Functions and data structures", "DOM and events", "Forms and state", "Interactive project"], "A task list or quiz interface with accessible controls."],
  "sql-databases": ["SQL and Database Fundamentals", "Learn to organise information and ask clear questions of relational data.", ["Understand tables, records, and relationships.", "Write queries to filter, sort, and summarise data.", "Explore safe updates and basic data modelling."], ["Database concepts", "Selecting and filtering data", "Joins and aggregation", "Data modelling basics", "Query practice project"], "A fictional student course catalogue database exercise."]
};

const page = document.body.dataset.page || "home";
const site = document.getElementById("site");
const link = (href, text, cls = "") => `<a class="${cls}" href="${href}">${text}</a>`;
const imagePath = name => `assets/images/${imageSources[name] || name}`;
const image = (name, alt, cls = "") => `<img class="${cls}" src="${imagePath(name)}" alt="${alt}" loading="lazy">`;

function header() {
  return `<a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header"><div class="nav-wrap">
    <a class="brand" href="index.html" aria-label="Coding Training Institute home"><span class="brand-mark">&lt;/&gt;</span><span>Coding Training<br><b>Institute</b></span></a>
    <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav class="main-nav" aria-label="Main navigation">
      ${link("index.html","Home",page==="home"?"active":"")}
      <div class="nav-dropdown"><button class="nav-dropdown-toggle" aria-expanded="false">Courses <span aria-hidden="true">⌄</span></button><div class="dropdown-menu">${link("courses.html","All Courses")}${link("python-programming.html","Python Programming")}${link("web-development.html","Web Development")}${link("learning-paths.html","Learning Paths")}</div></div>
      ${link("learning-paths.html","Learning",page==="learning-paths"?"active":"")}
      ${link("student-projects.html","Student Projects",page==="student-projects"?"active":"")}
      ${link("contact.html","Contact",page==="contact"?"active":"")}
      ${link("enquire.html","Enquire Now","nav-cta")}
    </nav>
  </div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="container footer-grid">
    <div class="footer-about"><a class="brand brand-light" href="index.html"><span class="brand-mark">&lt;/&gt;</span><span>Coding Training<br><b>Institute</b></span></a><p>Practical, guided technology learning for curious minds at every stage.</p><div class="social-links"><a href="https://www.instagram.com/" aria-label="Instagram">ig</a><a href="https://www.linkedin.com/" aria-label="LinkedIn">in</a><a href="https://www.youtube.com/" aria-label="YouTube">▶</a></div></div>
    <div><h3>Explore</h3>${link("courses.html","Courses")}${link("learning-paths.html","Learning Paths")}${link("student-projects.html","Student Projects")}${link("career-preparation.html","Career Preparation")}</div>
    <div><h3>Institute</h3>${link("about.html","About")}${link("contact.html","Contact")}${link("faq.html","FAQs")}${link("enquire.html","Enquire Now")}</div>
    <div><h3>Get in touch</h3><p>Demo Campus, Learning Avenue<br>Pune, Maharashtra, India</p><p><a href="tel:+910000000000">+91 00000 00000</a><br><a href="mailto:hello@codinginstitute.example">hello@codinginstitute.example</a></p></div>
  </div><div class="footer-bottom"><div class="container"><span>© <span id="year"></span> Coding Training Institute. Fictional demo content.</span><span>Learning today, building tomorrow.</span></div></div></footer>
  <a class="whatsapp-float" href="https://wa.me/910000000000?text=Hello%2C%20I%20would%20like%20to%20know%20about%20courses." target="_blank" rel="noopener noreferrer" aria-label="Talk to Our Training Team on WhatsApp"><span class="wa-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M6 26l1.5-5A12 12 0 1 1 12 25.5L6 26Z" stroke="white" stroke-width="2.3" stroke-linejoin="round"/><path d="M12 11c-.4-.8-.8-.8-1.2-.8-.3 0-.8.1-1.1.5-.4.4-1.4 1.4-1.4 3.3s1.5 3.8 1.7 4.1c.2.3 2.9 4.6 7.1 6.2 3.5 1.4 4.2 1.1 5 .9.8-.2 2.4-1 2.7-2 .4-1 .4-1.8.2-2-.2-.1-.5-.3-1.1-.6s-2.4-1.2-2.8-1.3c-.4-.1-.7-.2-1 .3-.3.4-1.1 1.3-1.4 1.6-.3.3-.5.3-1 .1s-1.8-.7-3.4-2.1c-1.2-1.1-2.1-2.4-2.4-2.9-.3-.5 0-.8.2-1 .2-.2.5-.5.7-.8.2-.3.3-.5.4-.8.1-.3 0-.6-.1-.8L12 11Z" fill="white" transform="translate(-1 -2) scale(.92)"/></svg></span><span class="wa-tooltip">Talk to Our Training Team</span></a>
  <div class="lightbox" role="dialog" aria-modal="true" aria-label="Project preview" hidden><button class="lightbox-close" aria-label="Close preview">×</button><img alt=""><p></p></div>`;
}

function eyebrow(text) { return `<span class="eyebrow"><span></span>${text}</span>`; }
function sectionHead(eyebrowText, title, copy = "") { return `<div class="section-head">${eyebrow(eyebrowText)}<h2>${title}</h2>${copy ? `<p>${copy}</p>` : ""}</div>`; }
function pageHero(eyebrowText, title, copy) { return `<section class="page-hero"><div class="container page-hero-inner">${eyebrow(eyebrowText)}<h1>${title}</h1><p>${copy}</p></div><div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div></section>`; }

function courseCard(course, index) {
  const sectionId=course.title==="C Programming"?"c-programming":course.title==="C++ Programming"?"cpp-programming":course.title==="Data Structures and Algorithms"?"data-structures":course.title==="Software Testing Fundamentals"?"software-testing":"";
  return `<article class="course-card" ${sectionId?`id="${sectionId}"`:""} data-category="${course.category}" data-search="${course.title.toLowerCase()} ${course.description.toLowerCase()}">
    <a href="${course.href}" class="course-image" aria-label="Explore ${course.title}">${image(course.image,`${course.title} illustration`)}<span class="course-icon">${course.icon}</span></a>
    <div class="course-content"><div class="course-meta"><span>${course.category}</span><span>${String(index + 1).padStart(2,"0")}</span></div><h3>${link(course.href,course.title)}</h3><p>${course.description}</p><div class="course-info"><span>◷ ${course.duration}</span><span>◇ ${course.level}</span></div><div class="card-actions">${link(course.href,"View Course","text-link")}${link("enquire.html?course="+encodeURIComponent(course.title),"Enquire","small-button")}</div></div></article>`;
}

function pathCard(path,index) {
  return `<a class="path-card ${path.color}" href="learning-paths.html#path-${index+1}"><span class="path-number">${path.icon}</span><h3>${path.title}</h3><ol>${path.tags.map(t=>`<li>${t}</li>`).join("")}</ol><span class="path-arrow">Explore path <b>↗</b></span></a>`;
}

function projectCard(project) {
  return `<article class="project-card" data-category="${project.category}"><button class="project-image" data-lightbox="${imagePath(project.image)}" data-title="${project.title}" aria-label="Preview ${project.title}">${image(project.image,`${project.title} demo preview`)}<span class="image-zoom">↗</span></button><div class="project-content"><span class="tag">${project.category} demo</span><h3>${project.title}</h3><p>${project.description}</p><div class="project-bottom"><span>${project.tools}</span>${link(`project-details.html?project=${encodeURIComponent(project.title)}`,"Details ↗","text-link")}</div></div></article>`;
}

function homePage() {
  return `<main id="main">
  <section class="hero"><div class="container hero-grid"><div class="hero-copy">${eyebrow("A better way to learn technology")}<h1>Learn to Code.<br><span>Create the Future.</span></h1><p>Build practical programming skills through structured courses, hands-on projects, and guided technical learning.</p><div class="hero-actions">${link("courses.html","Explore Courses","button button-mint")}${link("learning-paths.html","Start Learning","button button-outline")}</div><div class="hero-proof"><div class="avatar-stack"><span>CT</span><span>01</span><span>+</span></div><p><b>Learn by building</b><br><small>One concept. One project. Every step.</small></p></div></div>
  <div class="hero-visual"><div class="code-window"><div class="window-bar"><span></span><span></span><span></span><small>learning.py</small></div><div class="code-body"><div class="code-line"><i>01</i><span><em>class</em> <b>FutureBuilder</b>:</span></div><div class="code-line"><i>02</i><span>&nbsp;&nbsp;<em>def</em> <b>__init__</b>(self, curiosity):</span></div><div class="code-line"><i>03</i><span>&nbsp;&nbsp;&nbsp;&nbsp;self.skills = []</span></div><div class="code-line"><i>04</i><span>&nbsp;&nbsp;&nbsp;&nbsp;self.curiosity = curiosity</span></div><div class="code-line"><i>05</i><span></span></div><div class="code-line"><i>06</i><span>&nbsp;&nbsp;<em>def</em> <b>build</b>(self, idea):</span></div><div class="code-line"><i>07</i><span>&nbsp;&nbsp;&nbsp;&nbsp;<strong>return</strong> idea + <mark>"practice"</mark></span></div><div class="code-line"><i>08</i><span class="cursor-line">▍</span></div></div><div class="code-status"><span>● Ready to learn</span><span>UTF-8 &nbsp; Python</span></div></div>${image("hero-coding-institute.svg","Illustration of a coding workstation with a laptop and floating code panels","hero-art")}<div class="floating-note note-top"><span class="note-icon">✳</span><span><b>Learn by doing</b><small>Practical from day one</small></span></div><div class="floating-note note-bottom"><span class="note-icon note-dark">↗</span><span><b>Build your skills</b><small>One project at a time</small></span></div><div class="hero-dots"></div></div></div><div class="hero-bottom container"><span>PYTHON</span><span>WEB DEVELOPMENT</span><span>JAVA</span><span>DATABASES</span><span>PROBLEM SOLVING</span></div></section>
  <section class="intro-section section-pad"><div class="container intro-grid"><div class="intro-image-wrap">${image("coding-institute-about.svg","Students learning together in a welcoming coding classroom","intro-image")}<div class="image-caption"><span class="caption-symbol">{ }</span><span><b>Curiosity meets code</b><small>A practical learning environment</small></span></div></div><div class="intro-copy">${eyebrow("Welcome to your next chapter")}<h2>Your Journey into the World of Technology Starts Here</h2><p class="lead">Whether you are writing your first line of code or growing your technical toolkit, start with a clear path and supportive guidance.</p><p>At Coding Training Institute, lessons pair structured concepts with regular practice. Explore new ideas, work through small challenges, and bring your learning together in approachable demo projects.</p><ul class="check-list"><li>Learn at a beginner-friendly pace</li><li>Practise with guided exercises and projects</li><li>Explore career-focused technical skills</li></ul>${link("about.html","Get to know us","text-link arrow-link")}</div></div></section>
  <section class="courses-section section-pad section-tint"><div class="container">${sectionHead("Learn what you love","Popular Coding Courses","Choose a starting point, build confidence, and keep moving forward with practical learning.")}<div class="course-tools"><div class="filter-tabs" role="group" aria-label="Filter courses"><button class="filter-chip selected" data-course-filter="All">All courses</button><button class="filter-chip" data-course-filter="Programming">Programming</button><button class="filter-chip" data-course-filter="Web">Web</button><button class="filter-chip" data-course-filter="Data">Data</button><button class="filter-chip" data-course-filter="Career skills">Career skills</button></div><label class="search-box"><span aria-hidden="true">⌕</span><input type="search" id="course-search" placeholder="Search courses" aria-label="Search courses"></label></div><div class="course-grid">${courses.map(courseCard).join("")}</div><div class="center-action">${link("courses.html","Browse all 12 courses","button button-dark")}</div></div></section>
  <section class="paths-section section-pad"><div class="container">${sectionHead("Make a plan","Learning Paths","A simple sequence to help you focus on the skills you want to explore.")}<div class="path-grid">${paths.map(pathCard).join("")}</div></div></section>
  <section class="why-section section-pad"><div class="container why-grid"><div class="why-intro">${eyebrow("Learning that sticks")}<h2>Small steps.<br>Real progress.</h2><p>Build understanding through a learning experience that keeps practice, feedback, and curiosity in the loop.</p>${link("about.html","Why learn with us?","text-link arrow-link")}</div><div class="feature-grid">${[["⌘","Practical Coding Sessions","Work through bite-sized examples and guided practice."],["✳","Project-Based Learning","Bring ideas together in realistic demo projects."],["▤","Structured Course Modules","Follow a thoughtful sequence from basics onward."],["♡","Individual Learning Support","Get a friendly space to ask questions and review ideas."],["↗","Technical Guidance","Explore tools, concepts, and effective learning habits."],["◎","Career Preparation","Practise explaining and showcasing your technical work."]].map((f,i)=>`<article class="feature-card"><span class="feature-icon">${f[0]}</span><span class="feature-index">0${i+1}</span><h3>${f[1]}</h3><p>${f[2]}</p></article>`).join("")}</div></div></section>
  <section class="process-section section-pad"><div class="container">${sectionHead("Your learning journey","How We Teach","A steady, hands-on process that takes you from first principles to confident practice.")}<div class="process-grid">${["Understand Fundamentals","Learn Programming Concepts","Practice Coding","Build Mini Projects","Complete Realistic Demo Projects","Prepare for Technical Interviews"].map((item,i)=>`<article class="process-step"><span>0${i+1}</span><div class="process-dot">${["⌘","◇","&lt;/&gt;","◫","↗","◎"][i]}</div><h3>${item}</h3>${i<5?'<i class="process-connector"></i>':""}</article>`).join("")}</div></div></section>
  <section class="projects-section section-pad section-tint"><div class="container">${sectionHead("Made while learning","Student Projects Showcase","Fictional demo projects show how small skills can become something you can explore and explain.")}<div class="project-filters" role="group" aria-label="Filter student projects"><button class="filter-chip selected" data-project-filter="All">All projects</button><button class="filter-chip" data-project-filter="Web">Web</button><button class="filter-chip" data-project-filter="JavaScript">JavaScript</button><button class="filter-chip" data-project-filter="Python">Python</button></div><div class="project-grid">${projects.map(projectCard).join("")}</div><div class="center-action">${link("student-projects.html","Explore student projects","button button-dark")}</div></div></section>
  <section class="practice-section section-pad"><div class="container practice-grid"><div class="practice-copy">${eyebrow("Think. Try. Learn.")}<h2>Make room for<br><span>curiosity.</span></h2><p>Practise the building blocks of programming in small, approachable steps. The goal is not just to get an answer — it is to understand why it works.</p><ul class="practice-points"><li><span>01</span>Break a problem into smaller steps</li><li><span>02</span>Experiment with original code examples</li><li><span>03</span>Reflect, refine, and try again</li></ul>${link("learning-paths.html","Explore learning paths","text-link arrow-link")}</div><div class="practice-card"><div class="practice-card-top"><span><i></i><i></i><i></i></span><small>tiny_steps.js</small><span class="practice-label">CHALLENGE 01</span></div><div class="challenge-copy"><span class="challenge-tag">LOGIC &nbsp;·&nbsp; 5 MIN</span><h3>Count the steps</h3><p>Write a function that adds up the numbers from 1 to a given limit.</p></div><pre class="code-sample"><code><span class="code-muted">// A small original example</span>
function sumTo(limit) {
  let total = 0;
  for (let n = 1; n &lt;= limit; n++) {
    total += n;
  }
  return total;
}

sumTo(4); <span class="code-comment">// try it: 10</span></code></pre><div class="challenge-foot"><span>Hint: start at 1 and count up.</span><span class="mint-pill">Give it a try ↗</span></div></div></div></section>
  <section class="career-band"><div class="container career-grid"><div>${eyebrow("Beyond the classroom")}<h2>Build skills for your<br>next opportunity.</h2><p>Get support with the practical steps around your learning — from sharing your work to preparing for technical conversations.</p>${link("career-preparation.html","Explore career preparation","button button-mint")}</div><div class="career-list">${["Resume Preparation","Interview Preparation","Technical Practice","Communication Skills","Portfolio Development"].map((s,i)=>`<div><span>0${i+1}</span><b>${s}</b><span>↗</span></div>`).join("")}<small>Learning support only. No job or placement outcomes are guaranteed.</small></div></div></section>
  <section class="testimonial-section section-pad"><div class="container">${sectionHead("Learner stories","A little progress adds up","Fictional demo testimonials — individual learning experiences may vary.")}<div class="testimonial-grid"><article class="quote-card"><span class="quote-mark">“</span><p>The small exercises made new concepts feel much more approachable. I liked seeing my confidence grow one practice session at a time.</p><div class="quote-person"><span>AM</span><div><b>Aarav M.</b><small>Demo learner · Python foundations</small></div></div><div class="quote-stars">★★★★★</div></article><article class="quote-card quote-featured"><span class="quote-mark">“</span><p>I came in curious about websites and left with a project I could explain. The guided steps helped me connect the dots.</p><div class="quote-person"><span>SK</span><div><b>Sana K.</b><small>Demo learner · Web development</small></div></div><div class="quote-stars">★★★★★</div></article><article class="quote-card"><span class="quote-mark">“</span><p>Getting space to ask questions and try again made the learning experience feel supportive and practical.</p><div class="quote-person"><span>RD</span><div><b>Rohan D.</b><small>Demo learner · Java programming</small></div></div><div class="quote-stars">★★★★★</div></article></div></div></section>
  <section class="faq-section section-pad section-tint"><div class="container faq-layout"><div>${eyebrow("Good questions")}<h2>Curious?<br>Start here.</h2><p>A few helpful details before you begin.</p>${link("faq.html","Visit all FAQs","text-link arrow-link")}</div><div class="accordion">${faqs.slice(0,4).map((f,i)=>`<article class="faq-item"><button aria-expanded="false"><span>${f[0]}</span><b>+</b></button><div class="faq-answer" hidden><p>${f[1]}</p></div></article>`).join("")}</div></div></section>
  <section class="cta-section"><div class="container cta-inner"><div><span class="cta-orb"></span>${eyebrow("Your next chapter starts here")}<h2>Turn your interest in coding<br>into practical skills.</h2><p>Take the first step and tell us what you are curious about.</p></div>${link("enquire.html","Enquire About Courses","button button-mint")}</div></section>
  </main>`;
}

function aboutPage() {
  return `<main id="main">${pageHero("About the institute","Technology learning, made approachable.","A fictional learning institute built around thoughtful teaching, practical practice, and supportive guidance.")}<section class="section-pad"><div class="container intro-grid"><div class="intro-image-wrap">${image("programming-classroom.svg","Illustration of a welcoming programming classroom","intro-image")}</div><div class="intro-copy">${eyebrow("Our approach")}<h2>Your Journey into the World of Technology Starts Here</h2><p class="lead">We believe everyone can begin learning technology with the right structure, encouragement, and room to practise.</p><p>Our demo institute brings programming concepts to life with instructor-led explanations, hands-on coding sessions, and mini-projects. Each course is organised to help learners connect foundational ideas to useful examples.</p><ul class="check-list"><li>Beginner-friendly explanations and pacing</li><li>Practice-first lessons and guided demos</li><li>Technical learning with career context</li></ul></div></div></section><section class="section-pad section-tint"><div class="container">${sectionHead("What guides us","Learning with purpose","A learning environment where steady progress matters more than having all the answers on day one.")}<div class="feature-grid about-features">${[["01","Learn by doing","Small exercises make abstract concepts easier to explore."],["02","Stay curious","Questions and experimentation are part of the process."],["03","Build confidence","Practice helps learners understand and explain their work."]].map(x=>`<article class="feature-card"><span class="feature-index">${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join("")}</div></div></section><section class="cta-section"><div class="container cta-inner"><div>${eyebrow("Ready to explore?")}<h2>Find a course that fits your curiosity.</h2></div>${link("courses.html","Explore Courses","button button-mint")}</div></section></main>`;
}

function coursesPage() {
  return `<main id="main">${pageHero("Find your starting point","Courses to help you build real skills.","Explore programming, web, data, and software fundamentals through structured modules and practical demos.")}<section class="section-pad"><div class="container"><div class="course-tools course-tools-page"><div class="filter-tabs" role="group" aria-label="Filter courses"><button class="filter-chip selected" data-course-filter="All">All courses <span>12</span></button><button class="filter-chip" data-course-filter="Programming">Programming</button><button class="filter-chip" data-course-filter="Web">Web</button><button class="filter-chip" data-course-filter="Data">Data</button><button class="filter-chip" data-course-filter="Career skills">Career skills</button></div><label class="search-box"><span aria-hidden="true">⌕</span><input type="search" id="course-search" placeholder="Search courses" aria-label="Search courses"></label></div><p class="results-count" aria-live="polite"></p><div class="course-grid course-grid-full">${courses.map(courseCard).join("")}</div><p class="empty-state" hidden>No courses match that search. Try another keyword or category.</p></div></section><section class="cta-section"><div class="container cta-inner"><div>${eyebrow("Not sure where to start?")}<h2>We can help you choose a learning path.</h2></div>${link("enquire.html","Talk to our team","button button-mint")}</div></section></main>`;
}

function pathsPage() {
  return `<main id="main">${pageHero("A route through the skills","Learning Paths","Choose a goal and follow a sequence of topics that grows from foundations into practical demo work.")}<section class="section-pad"><div class="container path-grid path-grid-page">${paths.map((path,i)=>`<article id="path-${i+1}" class="path-card ${path.color} path-card-expanded"><span class="path-number">${path.icon}</span><h2>${path.title}</h2><p>A guided sequence that blends core concepts with steady practice.</p><ol>${path.tags.map((t,j)=>`<li><span>${String(j+1).padStart(2,"0")}</span>${t}</li>`).join("")}</ol>${link("courses.html","Explore related courses ↗","text-link")}</article>`).join("")}</div></section></main>`;
}

function projectsPage() {
  return `<main id="main">${pageHero("Made while learning","Student Projects","Explore fictional project previews that demonstrate practice, experimentation, and learning in progress.")}<section class="section-pad"><div class="container"><div class="project-filters" role="group" aria-label="Filter student projects"><button class="filter-chip selected" data-project-filter="All">All projects</button><button class="filter-chip" data-project-filter="Web">Web</button><button class="filter-chip" data-project-filter="JavaScript">JavaScript</button><button class="filter-chip" data-project-filter="Python">Python</button></div><div class="project-grid project-grid-full">${projects.map(projectCard).join("")}</div><p class="empty-state project-empty" hidden>No projects match this category yet.</p><p class="demo-note">All people, project titles, and work shown here are fictional demonstration content.</p></div></section></main>`;
}

function projectDetailPage() {
  const projectName = new URLSearchParams(location.search).get("project") || projects[0].title;
  const found = projects.find(p=>p.title===projectName) || projects[0];
  return `<main id="main">${pageHero("Project preview","A project built through practice.","A fictional demo project from our student project collection.")}<section class="section-pad"><div class="container project-detail"><div>${image(found.image,`${found.title} project preview`,"project-detail-image")}<button class="button button-dark project-detail-preview" data-lightbox="${imagePath(found.image)}" data-title="${found.title}">View image preview ↗</button></div><div class="project-detail-copy">${eyebrow(`${found.category} demo project`)}<h2>${found.title}</h2><p class="lead">${found.description}</p><p>This fictional example illustrates how course concepts can come together in a small, explainable project. Learners can adapt the scope, explore alternatives, and describe the decisions behind their work.</p><h3>Skills explored</h3><p>${found.tools}</p><h3>Project learning goals</h3><ul class="check-list"><li>Break the brief into achievable steps</li><li>Practise core course concepts in context</li><li>Review and explain the final demo</li></ul>${link("student-projects.html","← Back to projects","text-link")}</div></div></section></main>`;
}

function careerPage() {
  const items = [["Resume Preparation","Organise your learning, skills, and projects into a clear resume draft."],["Interview Preparation","Practise explaining your approach and talking through technical concepts."],["Technical Practice","Revisit foundations with guided reasoning and coding exercises."],["Communication Skills","Build confidence describing ideas and asking thoughtful questions."],["Portfolio Development","Present selected demo projects with context and clear explanations."]];
  return `<main id="main">${pageHero("Career preparation","Prepare with confidence, one step at a time.","Explore practical learning support that can help you communicate your skills and present your work.")}<section class="section-pad"><div class="container career-prep-grid"><div>${eyebrow("Helpful support")}<h2>Build the habits behind a strong next step.</h2><p class="lead">Career preparation is part of the learning journey — a chance to reflect, practise, and become more comfortable sharing what you know.</p><p>Support options shown here are illustrative and do not guarantee jobs, placements, salaries, or specific outcomes.</p>${link("enquire.html","Ask about learning support","button button-dark")}</div><div class="career-support-list">${items.map((item,i)=>`<article><span>0${i+1}</span><div><h3>${item[0]}</h3><p>${item[1]}</p></div><b>↗</b></article>`).join("")}</div></div></section></main>`;
}

function faqPage() {
  const all = [...faqs,["How long do courses take?","Illustrative durations vary by course and are shown on course cards. Ask us for current demo schedules and details."],["What learning modes can I ask about?","You can enquire about online or in-person learning options. Availability and schedules are illustrative."],["Do you provide official certifications?","This fictional demonstration site does not represent an official certification or affiliation with any software or programming organization."]];
  return `<main id="main">${pageHero("Help & information","Frequently asked questions","Helpful answers about learning, courses, and what to expect.")}<section class="section-pad"><div class="container faq-page-layout"><aside class="faq-sidebar">${eyebrow("Need a hand?")}<h2>Still have a question?</h2><p>Send a note and our demo training team will be happy to help.</p>${link("contact.html","Contact us ↗","text-link")}</aside><div class="accordion">${all.map(f=>`<article class="faq-item"><button aria-expanded="false"><span>${f[0]}</span><b>+</b></button><div class="faq-answer" hidden><p>${f[1]}</p></div></article>`).join("")}</div></div></section></main>`;
}

function contactPage(enquiry = false) {
  return `<main id="main">${pageHero(enquiry?"Take the first step":"We're here to help",enquiry?"Enquire About Courses":"Contact Coding Training Institute",enquiry?"Tell us what you would like to learn, and we’ll share helpful course information.":"Have a question about courses or learning options? Send a note to our demo team.")}<section class="section-pad"><div class="container contact-layout"><div class="contact-info">${eyebrow("Let's talk learning")}<h2>We'd love to hear what you're curious about.</h2><p>Share a little about your goals and we'll help you explore a suitable starting point.</p><div class="contact-detail"><span>✉</span><div><small>Email</small><a href="mailto:hello@codinginstitute.example">hello@codinginstitute.example</a></div></div><div class="contact-detail"><span>⌖</span><div><small>Demo campus</small><p>Learning Avenue, Pune<br>Maharashtra, India</p></div></div><div class="contact-detail"><span>◷</span><div><small>Demo phone</small><a href="tel:+910000000000">+91 00000 00000</a></div></div><p class="demo-note">Fictional demo contact details. Form submissions are not sent to a server.</p></div><form class="enquiry-form" id="enquiry-form" novalidate><h2>${enquiry?"Course enquiry":"Send us a message"}</h2><p>Fields marked <span class="required">*</span> are required.</p><div class="form-grid"><label>Full Name <span class="required">*</span><input name="name" autocomplete="name" required minlength="2" placeholder="Your full name"></label><label>Email <span class="required">*</span><input type="email" name="email" autocomplete="email" required placeholder="you@example.com"></label><label>Phone Number <span class="required">*</span><input type="tel" name="phone" autocomplete="tel" required inputmode="tel" pattern="[0-9+\\s\\(\\)\\-]{8,18}" placeholder="+91 00000 00000"></label><label>Current Qualification<select name="qualification" required><option value="">Select an option</option><option>High school</option><option>College student</option><option>Graduate</option><option>Working professional</option><option>Other</option></select></label><label>Course Interested In <span class="required">*</span><select name="course" required><option value="">Choose a course</option>${courses.map(c=>`<option>${c.title}</option>`).join("")}<option>Not sure yet</option></select></label><label>Programming Experience<select name="experience"><option value="">Choose an option</option><option>I'm completely new</option><option>Some beginner practice</option><option>I've built a few projects</option><option>I'm learning to advance my skills</option></select></label><label>Preferred Learning Mode<select name="mode"><option value="">Choose an option</option><option>Online</option><option>In person</option><option>I'd like to discuss</option></select></label><label class="full-field">Message<textarea name="message" rows="4" placeholder="What would you like to learn?"></textarea></label></div><div class="form-feedback" role="status" aria-live="polite"></div><button class="button button-dark submit-button" type="submit">Send ${enquiry?"Enquiry":"Message"} <span>↗</span></button><small class="form-privacy">Demo form only. Your information stays in this browser and is not submitted to a server.</small></form></div></section></main>`;
}

function courseDetailPage() {
  const detail = courseDetails[page] || courseDetails["web-development"];
  const [title, intro, objectives, modules, project] = detail;
  const course = courses.find(c=>c.title===title) || {duration:"12 weeks",level:"Beginner friendly"};
  return `<main id="main">${pageHero("Course details",title,intro)}<section class="section-pad"><div class="container detail-layout"><article class="course-detail-main"><div class="detail-highlights"><span>◷ Illustrative duration: <b>${course.duration}</b></span><span>◇ Suitable for: <b>${course.level}</b></span></div><h2>What you'll learn</h2><p class="lead">${intro}</p><ul class="check-list">${objectives.map(o=>`<li>${o}</li>`).join("")}</ul><h2>Learning modules</h2><div class="module-list">${modules.map((m,i)=>`<article><span>0${i+1}</span><h3>${m}</h3><b>+</b></article>`).join("")}</div><h2>Practice and mini projects</h2><p>Short exercises give you room to practise each topic. For a guided mini project, try: <b>${project}</b></p><h2>Who this course may suit</h2><p>Beginners, students, fresh graduates, and professionals who want a structured way to explore ${title.toLowerCase()} concepts. No specific career outcome is promised.</p></article><aside class="detail-sidebar"><div class="detail-image">${image(courses.find(c=>c.title===title)?.image || "web-development.svg",`${title} course illustration`)}</div><div class="detail-side-card"><span class="eyebrow">Take the next step</span><h3>Curious about this course?</h3><p>Tell us what you want to learn and ask about a suitable study plan.</p>${link("enquire.html?course="+encodeURIComponent(title),"Enquire About This Course","button button-mint")}${link("courses.html","← Browse all courses","text-link")}</div></aside></div></section><section class="section-pad section-tint"><div class="container">${sectionHead("Keep exploring","Related learning","Build your learning journey with complementary topics.")}<div class="related-links">${courses.filter(c=>c.title!==title).slice(0,3).map(c=>link(c.href,`${c.title} ↗`,"related-link")).join("")}</div></div></section></main>`;
}

function render() {
  let content;
  if(page==="home") content=homePage();
  else if(page==="about") content=aboutPage();
  else if(page==="courses") content=coursesPage();
  else if(page==="learning-paths") content=pathsPage();
  else if(page==="student-projects") content=projectsPage();
  else if(page==="project-details") content=projectDetailPage();
  else if(page==="career-preparation") content=careerPage();
  else if(page==="faq") content=faqPage();
  else if(page==="contact"||page==="enquire") content=contactPage(page==="enquire");
  else content=courseDetailPage();
  site.innerHTML=header()+content+footer();
  document.title=page==="home"?"Coding Training Institute":`${document.body.dataset.page.replace(/-/g," ").replace(/\b\w/g,c=>c.toUpperCase())} | Coding Training Institute`;
  const favicon=document.querySelector('link[rel="icon"]');
  if(favicon){favicon.href=imagePath("hero-coding-institute.svg");favicon.type="image/webp";}
  const year=document.getElementById("year"); if(year) year.textContent=new Date().getFullYear();
  initInteractions();
}

function initInteractions() {
  const menuToggle=document.querySelector(".menu-toggle");
  const nav=document.querySelector(".main-nav");
  menuToggle?.addEventListener("click",()=>{
    const open=menuToggle.getAttribute("aria-expanded")==="true";
    menuToggle.setAttribute("aria-expanded",String(!open));
    menuToggle.setAttribute("aria-label",open?"Open navigation":"Close navigation");
    nav.classList.toggle("nav-open",!open);
    document.body.classList.toggle("menu-open",!open);
  });
  document.querySelectorAll(".nav-dropdown-toggle").forEach(button=>button.addEventListener("click",()=>{
    const expanded=button.getAttribute("aria-expanded")==="true";
    button.setAttribute("aria-expanded",String(!expanded));
    button.parentElement.classList.toggle("dropdown-open",!expanded);
  }));
  document.querySelectorAll("[data-course-filter]").forEach(button=>button.addEventListener("click",()=>{
    document.querySelectorAll("[data-course-filter]").forEach(b=>b.classList.toggle("selected",b.dataset.courseFilter===button.dataset.courseFilter));
    filterCourses(button.dataset.courseFilter);
  }));
  const search=document.getElementById("course-search");
  search?.addEventListener("input",()=>filterCourses(document.querySelector("[data-course-filter].selected")?.dataset.courseFilter||"All",search.value));
  document.querySelectorAll("[data-project-filter]").forEach(button=>button.addEventListener("click",()=>{
    document.querySelectorAll("[data-project-filter]").forEach(b=>b.classList.toggle("selected",b.dataset.projectFilter===button.dataset.projectFilter));
    filterProjects(button.dataset.projectFilter);
  }));
  document.querySelectorAll(".faq-item button").forEach(button=>button.addEventListener("click",()=>{
    const expanded=button.getAttribute("aria-expanded")==="true";
    button.setAttribute("aria-expanded",String(!expanded));
    button.querySelector("b").textContent=expanded?"+":"−";
    button.nextElementSibling.hidden=expanded;
    button.closest(".faq-item").classList.toggle("faq-open",!expanded);
  }));
  document.querySelectorAll("[data-lightbox]").forEach(button=>button.addEventListener("click",()=>openLightbox(button.dataset.lightbox,button.dataset.title)));
  const lightbox=document.querySelector(".lightbox");
  lightbox?.querySelector(".lightbox-close").addEventListener("click",closeLightbox);
  lightbox?.addEventListener("click",event=>{if(event.target===lightbox)closeLightbox();});
  document.addEventListener("keydown",event=>{if(event.key==="Escape")closeLightbox();});
  const form=document.getElementById("enquiry-form");
  if(form){
    const requested=new URLSearchParams(location.search).get("course");
    const courseSelect=form.elements.course;
    if(requested&&[...courseSelect.options].some(option=>option.value===requested)) courseSelect.value=requested;
    form.addEventListener("submit",event=>{
      event.preventDefault();
      const feedback=form.querySelector(".form-feedback");
      const phone=form.elements.phone;
      phone.setCustomValidity(/^[0-9+()\s-]{8,18}$/.test(phone.value.trim())?"":"Please enter a valid phone number using 8–18 digits and common phone symbols.");
      if(!form.reportValidity()){feedback.textContent="Please review the highlighted fields and try again.";feedback.className="form-feedback error";return;}
      feedback.textContent="Thanks! Your demo enquiry is ready. This form does not send data to a server.";
      feedback.className="form-feedback success";
      form.reset();
    });
  }
  document.addEventListener("click",event=>{
    if(!event.target.closest(".nav-dropdown")) document.querySelectorAll(".nav-dropdown").forEach(dropdown=>{dropdown.classList.remove("dropdown-open");dropdown.querySelector("button")?.setAttribute("aria-expanded","false");});
    if(nav?.classList.contains("nav-open")&&!event.target.closest(".site-header")) {
      nav.classList.remove("nav-open");document.body.classList.remove("menu-open");
      menuToggle?.setAttribute("aria-expanded","false");menuToggle?.setAttribute("aria-label","Open navigation");
    }
  });
}

function filterCourses(category,query="") {
  let visible=0;
  document.querySelectorAll(".course-card").forEach(card=>{
    const matchCategory=category==="All"||card.dataset.category===category;
    const matchQuery=card.dataset.search.includes(query.trim().toLowerCase());
    card.hidden=!(matchCategory&&matchQuery);
    if(!card.hidden) visible++;
  });
  const count=document.querySelector(".results-count");
  if(count) count.textContent=`Showing ${visible} course${visible===1?"":"s"}`;
  const empty=document.querySelector(".empty-state:not(.project-empty)");
  if(empty) empty.hidden=visible!==0;
}

function filterProjects(category) {
  let visible=0;
  document.querySelectorAll(".project-card").forEach(card=>{
    card.hidden=!(category==="All"||card.dataset.category===category);
    if(!card.hidden) visible++;
  });
  const empty=document.querySelector(".project-empty");
  if(empty) empty.hidden=visible!==0;
}

function openLightbox(src,title) {
  const box=document.querySelector(".lightbox");
  if(!box)return;
  box.querySelector("img").src=src;
  box.querySelector("img").alt=`${title} image preview`;
  box.querySelector("p").textContent=title;
  box.hidden=false;
  document.body.classList.add("lightbox-open");
  box.querySelector(".lightbox-close").focus();
}
function closeLightbox() {
  const box=document.querySelector(".lightbox");
  if(box&&!box.hidden){box.hidden=true;document.body.classList.remove("lightbox-open");}
}

render();
