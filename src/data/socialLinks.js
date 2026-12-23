/**
 * Centralized portfolio configuration.
 * Update personal details, availability, links, and resume path here.
 */

export const siteConfig = {
  brand: {
    wordmark: 'NASIR.',
    name: 'Nasir Khan',
    roleLabel: 'SOFTWARE DEVELOPER · AI & ML',
    location: 'Based in India',
  },

  availability: {
    enabled: true,
    text: 'Open to opportunities',
  },

  hero: {
    headlineLine1: 'Building digital products',
    headlineLine2: 'that solve real problems.',
    description:
      "I'm Nasir Khan, a Computer Science student passionate about software development, modern web technologies, and turning ideas into useful digital products.",
    primaryCta: {
      label: 'Explore My Work',
      href: '#work',
    },
    secondaryCta: {
      label: 'Get In Touch',
      href: '#contact',
    },
    // Set profileImage.enabled to true and provide src to display a photo instead of the hero animation.
    profileImage: {
      enabled: false,
      src: '',
      alt: 'Nasir Khan portrait',
    },
  },

  about: {
    heading: 'A little about me.',
    paragraphs: [
      "I'm Nasir Khan, a Computer Science student specializing in Artificial Intelligence and Machine Learning. I enjoy building web applications, exploring new technologies, and turning practical ideas into working products.",
      'My interests include frontend development, application engineering, and product development. I value clean interfaces, maintainable code, and solutions that solve real problems.',
    ],
    // Replace with your portrait path (e.g. '/images/nasir-profile.jpg') when ready.
    profileImage: {
      src: '/Nasir.jpeg',
      alt: 'Nasir Khan — Computer Science & AI/ML Student',
    },
    facts: [
      {
        label: 'Education',
        value: 'B.Tech — Computer Science & Engineering (AI & ML)',
      },
      {
        label: 'Focus',
        value: 'Web Development & Product Engineering',
      },
      {
        label: 'Interests',
        value: 'Software Development, AI & ML, and Startups',
      },
      {
        label: 'Location',
        value: 'India',
      },
    ],
  },

  contact: {
    heading: "Have an idea? Let's build it.",
    description:
      "I'm always interested in exploring meaningful projects, collaborating with developers, and connecting with people building useful products.",
    // Replace placeholder values below with your real email, social profiles, and resume file.
    email: 'mdnasir078667@gmail.com',
    githubUrl: 'https://github.com/MDNasir0786',
    linkedinUrl: 'https://www.linkedin.com/in/nasir-khan-647847212',
    resumeUrl: '/Nasir_Khan_Resume.pdf',
    resumeFilename: 'Nasir_Khan_Resume.pdf',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Stack', href: '#stack' },
    { label: 'Contact', href: '#contact' },
  ],

  footer: {
    note: 'Designed & built with care.',
  },
};
