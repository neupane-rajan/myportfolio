// Single source of truth for Rajan Neupane's portfolio content.

export const siteData = {
  name: 'Rajan Neupane',
  location: 'Kailali, Nepal',
  role: 'Developer & Lifelong Learner',
  year: 2026,

  hero: {
    headline: 'Developer & Lifelong Learner',
    supporting:
      "I'm Rajan Neupane, a self-taught developer from Kailali, Nepal. I build software, explore computer science, and enjoy learning about science, mathematics, physics, and philosophy. Always curious, always learning, and always building.",
    primaryCta: 'View my work',
    secondaryCta: 'Get in touch',
  },

  workSection: {
    heading: 'Selected work',
    note: 'Web applications, terminal utilities, and Linux tools built through independent learning and experimentation.',
  },

  skillsSection: {
    heading: 'Skills & tools',
    note: 'Languages, frameworks, databases, and Linux tools I build with every day.',
  },

  explorations: {
    heading: 'Explorations',
    teaserHeading: 'Beyond the code',
    teaserMessage:
      "Software is only one part of what keeps me curious. Outside the editor, I spend time reading books, following research papers, and exploring ideas across science, mathematics, physics, and philosophy.",
    teaserCta: 'Explore notes & bookshelf',
    intro:
      "My curiosity doesn't stop at software development. I'm interested in understanding ideas, exploring different disciplines, and learning how things work.",
    subtext:
      'A living archive for documenting what I read, study, discover, and experiment with.',
    items: [
      {
        id: 'research-papers',
        index: '01',
        title: 'Research papers',
        status: 'Coming soon',
        description:
          "A space where I'll publish my research papers later, along with summaries, notes, and reflections on papers that catch my attention.",
      },
      {
        id: 'thoughts',
        index: '02',
        title: 'Thoughts',
        status: 'Coming soon',
        description:
          'Ideas, questions, reflections, and perspectives on philosophy, knowledge, science, and how things work.',
      },
      {
        id: 'experiments',
        index: '03',
        title: 'Experiments',
        status: 'Coming soon',
        description:
          'Small experiments, programming language explorations, technical challenges, and things I build out of curiosity.',
      },
      {
        id: 'bookshelf',
        index: '04',
        title: 'Bookshelf',
        status: '8 books read',
        description:
          "Books I've read and want to revisit across philosophy, science, literature, and psychology.",
        books: [
          {
            slug: 'sophies-world',
            title: "Sophie's World",
            author: 'Jostein Gaarder',
            cover: 'https://covers.openlibrary.org/b/isbn/9780425152256-L.jpg',
          },
          {
            slug: 'gunahon-ka-devta',
            title: 'Gunahon Ka Devta',
            author: 'Dharamvir Bharati',
            cover: 'https://covers.openlibrary.org/b/isbn/9789355182449-L.jpg',
          },
          {
            slug: 'how-we-learn',
            title: 'How We Learn',
            author: 'Stanislas Dehaene',
            cover: 'https://covers.openlibrary.org/b/id/10128615-L.jpg',
          },
          {
            slug: 'crime-and-punishment',
            title: 'Crime and Punishment',
            author: 'Fyodor Dostoevsky',
            cover: 'https://covers.openlibrary.org/b/id/14831464-L.jpg',
          },
          {
            slug: 'notes-from-underground',
            title: 'Notes from Underground',
            author: 'Fyodor Dostoevsky',
            cover: 'https://covers.openlibrary.org/b/isbn/9780679734529-L.jpg',
          },
          {
            slug: '1984',
            title: '1984',
            author: 'George Orwell',
            cover: 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg',
          },
          {
            slug: 'animal-farm',
            title: 'Animal Farm',
            author: 'George Orwell',
            cover: 'https://covers.openlibrary.org/b/isbn/9780451526342-L.jpg',
          },
          {
            slug: 'the-silent-patient',
            title: 'The Silent Patient',
            author: 'Alex Michaelides',
            cover: 'https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg',
          },
        ],
      },
    ],
  },

  about: {
    heading: 'About',
    paragraphs: [
      "I'm Rajan Neupane, a self-taught developer who enjoys building software and understanding how things work.",
      "My programming journey wasn't always straightforward. During my first year and a half, I spent too much time following tutorials and jumping between courses without building much independently.",
      'Things changed when I started creating my own projects. I began with small scripts, gradually moved towards applications, and learned by experimenting and solving problems.',
      'Today, I work on independent software projects, teach Python to students, and contribute to Niijo Tech, a technology company focused on software development and digital education.',
      "Beyond programming, I'm interested in science, mathematics, physics, and philosophy. I enjoy learning different programming languages, exploring new concepts, asking questions, and connecting ideas across disciplines.",
    ],
    philosophy:
      'I believe the best way to learn is to stay curious, question what you know, and keep building.',
    workspaceHeading: 'My workspace',
    workspaceCaption: 'My daily development environment.',
    photo: '/images/about-workspace.jpg',
    photoAlt:
      'Minimal daylight Linux developer workspace with laptop, terminal editor, and notebook',
    environment: [
      { label: 'Operating system', value: 'Arch Linux x86_64' },
      { label: 'Window manager', value: 'Hyprland' },
      { label: 'Shell', value: 'Zsh' },
      { label: 'Editor', value: 'Neovim' },
    ],
  },

  contact: {
    heading: 'Get in touch',
    invitation:
      "I'm always happy to connect with developers, learners, researchers, and curious minds. Whether it's software development, Python, Linux, science, mathematics, or an interesting idea, feel free to reach out.",
    email: 'rajanneupane@gmail.com',
    githubUrl: 'https://github.com/neupane-rajan',
    githubLabel: 'github.com/neupane-rajan',
    linkedinUrl: 'https://linkedin.com/in/rajan00',
    linkedinLabel: 'linkedin.com/in/rajan00',
    xUrl: 'https://x.com/neupanehere',
    xLabel: '@neupanehere',
  },
};

export const projects = [
  {
    slug: 'clokd',
    index: '01',
    title: 'Clokd',
    summary:
      'A lightweight terminal clock for Linux, designed to be minimal, aesthetically pleasing, and resource-efficient.',
    problem:
      'Keeping time visible inside a terminal-first tiling window manager setup without running a heavy graphical clock widget.',
    role: 'Creator & Maintainer',
    tools: ['C', 'Linux Terminal'],
    result:
      'A clean, minimal, resource-efficient clock built specifically for daily Linux terminal workflows.',
    timeframe: 'C · Linux · Open Source',
    liveUrl: null,
    codeUrl: 'https://github.com/neupane-rajan/clokd',
    screenshot: '/projects/clokd.jpg',
    screenshotAlt:
      'Clokd minimal terminal clock running inside a dark Linux terminal showing crisp time and date readout',
    caseStudy: {
      overview:
        'Clokd is a lightweight terminal clock written in C for Linux users who want a calm, minimal, and low-overhead timepiece right inside their terminal workflow.',
      problem:
        'In a keyboard-driven Linux environment like Hyprland, launching bulky desktop widgets breaks visual simplicity and consumes unnecessary resources.',
      constraints: [
        'Written in C for low memory usage and fast startup.',
        'Designed to stay visually calm and legible across different terminal sizes.',
        'Keep dependencies minimal for easy compilation on Linux.',
      ],
      process: [
        'Designed the minimal clock typography and centering layout inside the terminal.',
        'Implemented clean time retrieval, display rendering, and efficient refresh timing in C.',
        'Refined spacing and readability so it feels at home inside minimalist setups.',
      ],
      keyDecisions: [
        'Chose C instead of higher-level runtimes to keep the binary lightweight and resource-efficient.',
        'Focused strictly on aesthetic simplicity rather than crowding the screen with extra widgets.',
      ],
      result:
        'Published as an open-source Linux terminal utility focused on minimalism, visual clarity, and efficiency.',
      improvements: [
        'Add optional formatting flags for 12/24-hour display and date visibility.',
        'Expand color theming support to blend with custom terminal palettes.',
      ],
    },
  },
  {
    slug: 'cli-task-manager',
    index: '02',
    title: 'CLI Task Manager',
    summary:
      'A lightweight terminal-based task manager for creating, tracking, and organising to-dos directly from the command line.',
    problem:
      'Switching to heavy web-based to-do apps interrupts focus when most coding and planning happens inside the terminal.',
    role: 'Creator & Maintainer',
    tools: ['Python', 'CLI'],
    result:
      'Streamlines creating, tracking, and organising daily to-dos directly from the command line.',
    timeframe: 'Python · Open Source',
    liveUrl: null,
    codeUrl: 'https://github.com/neupane-rajan/CLI-Task-Manager',
    screenshot:
      'https://raw.githubusercontent.com/neupane-rajan/CLI-Task-Manager/main/image/project.png',
    screenshotAlt:
      'CLI Task Manager running in a dark terminal displaying a structured table of developer tasks with status checkboxes',
    caseStudy: {
      overview:
        'CLI Task Manager is a lightweight Python utility built to create, track, and organise to-dos directly from the terminal without distracting browser tabs.',
      problem:
        'GUI task managers often feel slow and over-engineered for developers who live in the shell and simply want fast, reliable tracking for everyday tasks.',
      constraints: [
        'Keep the interface lightweight and intuitive from the command line.',
        'Focus on clear task states so pending and completed items stay easy to scan.',
        'Write clean Python code that is straightforward to extend and learn from.',
      ],
      process: [
        'Defined the core actions: creating tasks, listing and tracking progress, and organising to-dos.',
        'Built clear terminal formatting so tasks remain readable in quick sessions.',
        'Iterated on workflow simplicity to reduce friction during everyday use.',
      ],
      keyDecisions: [
        'Built in Python for rapid iteration, readability, and practical CLI scripting.',
        'Kept command usage minimal so tasks can be captured in seconds.',
      ],
      result:
        'Delivered a practical open-source terminal task manager supporting focused, keyboard-first task organisation.',
      improvements: [
        'Add optional filtering by status, tag, or due date.',
        'Support clean export formats for backup or sharing.',
      ],
    },
  },
  {
    slug: 'niijo-tech-website',
    index: '03',
    title: 'Niijo Tech Website',
    summary:
      'A website for Niijo Tech, showcasing its software development services, digital solutions, and technology education initiatives.',
    problem:
      'Presenting Niijo Tech’s software services, digital solutions, and educational mission clearly on the web.',
    role: 'Web Developer',
    tools: ['TypeScript', 'Web Development'],
    result:
      'Establishes an online presence for Niijo Tech highlighting products, digital solutions, and technology education.',
    timeframe: 'TypeScript · Niijo Tech',
    liveUrl: 'https://www.niijotech.com/',
    codeUrl: 'https://github.com/neupane-rajan/Niijo-Website',
    screenshot: 'https://www.niijotech.com/og-image.jpg',
    screenshotAlt:
      'Official preview banner of Niijo Tech (niijotech.com) — IT company for software development and technology education in Nepal',
    caseStudy: {
      overview:
        'The official website project for Niijo Tech Private Limited, built to communicate the company’s work in software development, digital solutions, and bringing technology education to students.',
      problem:
        'A growing technology company needs a clear, trustworthy web presence that explains what it builds and why its mission matters to both clients and learners.',
      constraints: [
        'Balance software development services with the company’s educational focus.',
        'Maintain type safety and maintainable structure using TypeScript.',
        'Keep the layout clear, responsive, and approachable across devices.',
      ],
      process: [
        'Structured sections around Niijo Tech’s core pillars: software development, digital solutions, and technology education.',
        'Implemented the frontend codebase using TypeScript for predictable, maintainable components.',
        'Refined copy hierarchy and navigation so visitors can reach key information quickly.',
      ],
      keyDecisions: [
        'Adopted TypeScript to catch errors early and keep the codebase scalable as Niijo Tech grows.',
        'Prioritised straightforward communication over heavy decorative effects.',
      ],
      result:
        'Created the foundational web repository supporting Niijo Tech’s presence and ongoing digital initiatives.',
      improvements: [
        'Expand case studies for completed client and internal products.',
        'Add dedicated resources and announcements for student education programs.',
      ],
    },
  },
  {
    slug: 'cosmic-terminal-theme-pack',
    index: '04',
    title: 'Cosmic Terminal Theme Pack',
    summary:
      'A collection of space and nature-inspired themes for Kitty terminal and Fish shell, including Nebula, Solar, Forest, Ocean, and Midnight.',
    problem:
      'Finding cohesive, matching color themes that look balanced across both the Kitty terminal emulator and Fish shell.',
    role: 'Creator & Designer',
    tools: ['Shell', 'Kitty', 'Fish'],
    result:
      'Provides five curated themes — Nebula, Solar, Forest, Ocean, and Midnight — ready to switch across Kitty and Fish.',
    timeframe: 'Shell · Open Source',
    liveUrl: null,
    codeUrl: 'https://github.com/neupane-rajan/cosmic-terminal-theme-pack',
    screenshot: '/projects/cosmic-terminal-theme-pack.jpg',
    screenshotAlt:
      'Five cohesive terminal color theme previews labeled Nebula, Solar, Forest, Ocean, and Midnight for Kitty and Fish',
    caseStudy: {
      overview:
        'Cosmic Terminal Theme Pack brings together five cohesive palettes inspired by space and nature — Nebula, Solar, Forest, Ocean, and Midnight — tailored for Kitty terminal and Fish shell.',
      problem:
        'Mixing unrelated terminal and shell palettes often creates harsh contrast, inconsistent prompt colors, and visual fatigue during long coding sessions.',
      constraints: [
        'Ensure comfortable readability across both foreground text and syntax accents.',
        'Keep theme definitions cleanly structured for both Kitty and Fish configurations.',
        'Offer distinct moods covering both space-inspired and nature-inspired tones.',
      ],
      process: [
        'Curated five distinct palettes: Nebula, Solar, Forest, Ocean, and Midnight.',
        'Mapped each palette consistently across terminal backgrounds, text, and shell prompt highlights.',
        'Organised configuration files so users can apply and switch themes easily.',
      ],
      keyDecisions: [
        'Bundled matching Kitty and Fish configurations together rather than shipping isolated snippets.',
        'Focused on balanced contrast suited for everyday Linux coding environments.',
      ],
      result:
        'Released a clean open-source theme pack that gives Linux terminal users five coordinated, ready-to-use visual environments.',
      improvements: [
        'Add theme ports for Neovim and Hyprland borders for full desktop consistency.',
        'Include an interactive preview/installer helper script.',
      ],
    },
  },
  {
    slug: 'system-management-scripts',
    index: '05',
    title: 'System Management Scripts',
    summary:
      'A collection of Linux system maintenance scripts for automated package management, system cleanup, and routine maintenance.',
    problem:
      'Routine Arch Linux maintenance — updates, cleanup, and housekeeping — involves repetitive manual commands that are easy to forget or lose track of.',
    role: 'Creator & Maintainer',
    tools: ['Bash', 'Python', 'Linux'],
    result:
      'Centralises package management, system cleanup, and automation with readable visual feedback and structured logs.',
    timeframe: 'Bash & Python · Open Source',
    liveUrl: null,
    codeUrl: 'https://github.com/neupane-rajan/System-Management-Scripts',
    screenshot: '/projects/system-management-scripts.jpg',
    screenshotAlt:
      'Split terminal view showing a Linux maintenance script with timestamped OK status logs, cache checks, and cleanup summary',
    caseStudy: {
      overview:
        'System Management Scripts is an open-source collection of Bash and Python scripts built to automate Linux package management, cleanup tasks, and routine system maintenance with clear visual feedback and logging.',
      problem:
        'Maintaining a rolling-release Linux setup manually requires running multiple separate commands with little unified feedback or history of what changed.',
      constraints: [
        'Combine Bash shell ergonomics with Python scripting where structured logic helps.',
        'Provide clear visual feedback so actions are transparent while running.',
        'Record execution logs for easy review and troubleshooting.',
      ],
      process: [
        'Grouped recurring tasks across package management, system cleanup, and general automation.',
        'Added readable terminal output to show step-by-step progress clearly.',
        'Integrated logging so completed maintenance runs remain traceable.',
      ],
      keyDecisions: [
        'Used both Bash and Python to match each task to the most readable and practical tool.',
        'Prioritised clear visual feedback and logging over silent background execution.',
      ],
      result:
        'Created a practical toolkit that simplifies routine Linux maintenance while keeping operations visible and logged.',
      improvements: [
        'Add dry-run preview options across all cleanup routines.',
        'Support simple configuration files for user-specific directories and retention rules.',
      ],
    },
  },
];
