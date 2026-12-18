// ════════════════════════════════════════════════════════════════
//  siteConfig.js — THE ONE FILE YOU EDIT.
//  Change your details, text and projects here. No other file needs touching.
//  Media files go in /public (see CONTENT-GUIDE.md).
// ════════════════════════════════════════════════════════════════

export const siteConfig = {
  // ── 1. BRAND & PERSONAL ───────────────────────────────────────
  brandName: 'LOSERR EDIT',
  tagline: 'Crafting Stories Through Motion.',
  personalName: 'ANSAR VHORA',
  professionalTitle: 'Video Editor',
  shortBio:
    "I'm a video editor focused on transforming raw footage into meaningful visual experiences. From cinematic storytelling to commercial content, I believe every frame has a purpose.",
  location: 'Anand, Gujarat, India',

  // ── 2. CONTACT ────────────────────────────────────────────────
  phone: '+91 98752 70436',
  whatsappNumber: '919875270436', // country code + number, digits only
  email: 'ansarvahora313@gmail.com',
  instagramUrl: 'https://www.instagram.com/loserr.edit/',
  youtubeUrl: 'https://youtube.com/@loserredit',

  // ── 3. AVAILABILITY ───────────────────────────────────────────
  // 'available'  → "Available for new projects"
  // 'limited'    → "Limited availability"
  // 'booked'     → "Currently booked"
  availability: 'available',
  availabilityNote: '', // optional extra line, e.g. "Replies within 24 hours". Leave '' to hide.

  // ── 4. CONTACT FORM ───────────────────────────────────────────
  // Leave '' and the form prepares the message for email / WhatsApp.
  // To receive messages directly, paste a form endpoint here (e.g. a Formspree URL).
  formEndpoint: '',

  // ── 5. MEDIA FILES (inside /public) ───────────────────────────
  media: {
    logo: 'logo.png', //             public/logo.png        (optional, falls back to text)
    profile: 'profile.jpg', //       public/profile.jpg     (your photo)
    showreel: 'videos/showreel.mp4', // public/videos/showreel.mp4
  },

  // ── 6. SEO ────────────────────────────────────────────────────
  seo: {
    title: 'LOSERR EDIT — Video Editor Portfolio | Ansar Vhora',
    description:
      'LOSERR EDIT is the portfolio of Ansar Vhora, a video editor based in Anand, Gujarat, India. Automotive films, commercials, promotional videos and social media reels.',
  },

  // ── 7. HOMEPAGE TEXT ──────────────────────────────────────────
  hero: {
    headline: ['NOT JUST EDITING.', 'CREATING IMPACT.'],
    subtitle: 'Turning raw footage into powerful visual experiences.',
  },
  about: {
    heading: ['THE EDITOR', 'BEHIND THE', 'STORY.'],
  },
  contactSection: {
    heading: ["LET'S CREATE", 'SOMETHING', 'IMPACTFUL.'],
    text: 'Tell me about your project, your timeline and the style you have in mind.',
  },
  footerLine: 'Designed to move. Edited to connect.',

  // ── 8. NAVIGATION (ids match the sections) ────────────────────
  nav: [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'services', label: 'Services' },
    { id: 'process', label: 'Process' },
    { id: 'contact', label: 'Contact' },
  ],

  // ── 9. SKILLS ─────────────────────────────────────────────────
  skills: [
    'Professional Video Editing',
    'Motion Graphics',
    'Color Grading',
    'Sound Design',
    'Cinematic Storytelling',
    'Commercial Editing',
    'Social Media Reels',
  ],

  // ── 10. SERVICES ──────────────────────────────────────────────
  services: [
    {
      title: 'Brand Commercials',
      text: 'Focused, well-paced commercials that put the message first.',
    },
    {
      title: 'Instagram Reels',
      text: 'Sharp, rhythmic edits built for vertical viewing and designed to hold attention.',
    },
    {
      title: 'Automotive Videos',
      text: 'Detail-led edits for cars and detailing work, with smooth motion and considered sound.',
    },
    {
      title: 'Promotional Content',
      text: 'Polished promotional videos that present your brand with clarity and character.',
    },
    {
      title: 'Cinematic Films',
      text: 'Story-driven edits with deliberate pacing, colour and sound for a film-like finish.',
    },
  ],

  // ── 11. PROCESS ───────────────────────────────────────────────
  process: [
    { n: '01', title: 'Discover', text: 'Understanding the brand and creative vision.' },
    { n: '02', title: 'Create', text: 'Building the visual story.' },
    { n: '03', title: 'Refine', text: 'Polishing every frame and detail.' },
    { n: '04', title: 'Deliver', text: 'Providing the final professional video.' },
  ],

  // ── 12. PROJECT CATEGORIES ────────────────────────────────────
  categories: [
    { key: 'personal', label: 'Personal Projects' },
    { key: 'automotive', label: 'Automotive Films' },
    { key: 'commercial', label: 'Commercial Advertisements' },
    { key: 'promotional', label: 'Promotional Videos' },
    { key: 'reels', label: 'Social Media Reels' },
    { key: 'experiments', label: 'Creative Experiments' },
  ],

  // ── 13. PROJECTS ──────────────────────────────────────────────
  // To add a project: copy one block, give it a new id and file names.
  // 'category' must match a category key above.
  // 'thumbnail' is OPTIONAL. Leave it out and the card shows a real frame
  // taken from the video itself. Add one (e.g. 'thumbnails/x.jpg') for a custom cover.
  // 'preview' is optional: a short light clip for the hover preview
  // (if omitted, the main video is used).
  // The first project in the list is shown large, so put your strongest work first.
  projects: [
    {
      id: 'personal-01',
      title: 'Personal Edit 01',
      category: 'personal',
      description: 'A personal creative edit.',
    video: '/videos/personal-creative-1-edit.mp4.mp4',
    },
    {
      id: 'personal-02',
      title: 'Personal Edit 02',
      category: 'personal',
      description: 'A personal creative edit.',
      video: '/videos/personal-creative-2-edit.mp4.mp4',
    },
    {
      id: 'personal-03',
      title: 'Personal Edit 03',
      category: 'personal',
      description: 'A personal creative edit.',
      video: '/videos/personal-creative-3-edit.mp4.mp4',
    },
    {
      id: 'personal-04',
      title: 'Personal Edit 04',
      category: 'personal',
      description: 'A personal creative edit.',
      video: '/videos/personal-creative-4-edit.mp4.mp4',
    },
    {
      id: 'personal-05',
      title: 'Personal Edit 05',
      category: 'personal',
      description: 'A personal creative edit.',
      video: '/videos/personal-creative-5-edit.mp4.mp4',
    },

    // ── TEMPLATE for the next project (copy, remove the // and edit) ──
    // {
    //   id: 'project-06',
    //   title: 'Your Project Title',
    //   category: 'automotive',
    //   description: 'One short sentence about the project.',
    //   video: '/videos/project-06.mp4',
    //   thumbnail: '/thumbnails/project-06.jpg',   // optional
    // },
  ],
};
