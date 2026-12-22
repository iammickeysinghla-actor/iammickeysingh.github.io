export const heroImg = '/images/hero.jpg';
export const aboutImg = '/images/about.jpg';
export const reelVideoId = '__G6yFm80dI';
export const resumeUrl = '/documents/mickey-singh-resume.pdf';
export const resumePageImages = ['/documents/resume-page-1.jpg', '/documents/resume-page-2.jpg'];
export const channelUrl = 'https://www.youtube.com/@iammickeysingh';
export const contactEmail = 'iammickeysingh.la@gmail.com';

export interface Film {
  id: string;
  title: string;
  role: string;
  alt: string;
  isNew?: boolean;
}

export const films: Film[] = [
  { id: 'RWHZ_zaT5EU', title: 'wait, no.', role: 'Writer · Director · Producer', alt: 'wait, no.', isNew: true },
  { id: '9zgOYS0U0u4', title: 'East of Silence', role: 'Writer · Director · Producer', alt: 'East of Silence' },
  { id: 'm7EDG0mnXZQ', title: 'The Blender Situation', role: 'Writer · Director · Producer', alt: 'The Blender Situation' },
  { id: 'GIkJUjCeVUo', title: 'The Anatomy of Assembly', role: 'Writer · Director · Producer', alt: 'The Anatomy of Assembly' },
];

export const upcoming = [
  {
    eyebrow: 'Sunset III · Next',
    title: 'In Another Life, Tonight',
    meta: 'Short Film  ·  Complete  ·  Summer 2027 Release Planned',
    url: 'https://inanotherlifetonight.com',
  },
  {
    eyebrow: 'Sunset III · Next',
    title: 'We Live in LA',
    meta: 'Short Film  ·  Pre-Production  ·  Slated to Shoot Early 2027',
    url: 'https://weliveinla.iammickeysingh.com/',
  },
];

export interface Credit {
  title: string;
  sub: string;
  role: string;
}

export const filmCredits: Credit[] = [
  { title: 'In Another Life, Tonight', sub: 'Sunset III · Dir. Mickey Singh', role: 'Lead' },
  { title: 'Between Places', sub: 'Cinema 3.0 · Dir. Amir Jaffar', role: 'Lead' },
  { title: "We Can't Lose You", sub: 'Dir. Matt Winters', role: 'Lead' },
  { title: 'CODE', sub: 'Dir. Francisco Rosas', role: 'Lead' },
  { title: 'The Box', sub: 'Dir. Elizabeth Vasquez', role: 'Lead' },
  { title: 'Kismet', sub: 'Dir. Vigneshwar', role: 'Lead' },
  { title: 'SHE', sub: 'Dir. Shady Malak', role: 'Lead' },
  { title: 'The Game', sub: 'Dir. Sebastian Berenguer', role: 'Lead' },
  { title: 'Break-in-g Bulletin', sub: 'Dir. Natalia Espinoza Noriega', role: 'Lead' },
  { title: 'Feed Me', sub: 'Dir. Ushmey Chakraborty', role: 'Lead' },
  { title: 'The Things You Own', sub: 'Dir. Lucas Souza', role: 'Lead' },
  { title: 'I Call It a Skragg', sub: 'Dir. Lauren Morales', role: 'Supporting' },
  { title: 'The Kohinoor', sub: 'Dir. Sirtaj Bhangu', role: 'Supporting' },
  { title: 'A New Gardner', sub: 'Dir. Matt Stivender', role: 'Supporting' },
  { title: 'Dermes', sub: 'Dir. Aneka Meyersberg', role: 'Lead' },
  { title: 'Prospects', sub: 'Dir. Carter', role: 'Lead' },
];

export const tvCredits: Credit[] = [
  { title: 'Strings Attached — Season 2', sub: 'Cinema 3.0', role: 'Recurring' },
  { title: 'Kissing Cousins', sub: 'Cpics', role: 'Series Regular' },
];

export const theaterCredits: Credit[] = [
  { title: "Twilight of the Gold's", sub: 'Dir. JP Vinals', role: 'Lead' },
  { title: 'A Kid Like Jake', sub: 'Dir. Jim Jarrett', role: 'Lead' },
  { title: 'Christmas World', sub: 'Dir. Brandon Slezak', role: 'Lead' },
];

export const stats = [
  { n: '16+', l: 'Film Credits' },
  { n: '3', l: 'Languages' },
  { n: '6+', l: 'Years Training' },
  { n: '2', l: 'TV Credits' },
];

export const galleryImages: { src: string; objectPosition?: string }[] = [
  { src: '/images/about.jpg' },
  { src: '/images/gallery-02.jpg' },
  { src: '/images/gallery-03.jpg' },
  { src: '/images/gallery-04.jpg' },
  { src: '/images/gallery-05.jpg' },
  { src: '/images/gallery-06.jpg', objectPosition: '30% top' },
  { src: '/images/gallery-07.jpg' },
  { src: '/images/gallery-08.jpg' },
  { src: '/images/gallery-09.jpg' },
  { src: '/images/hero.jpg' },
  { src: '/images/gallery-10.jpg' },
  { src: '/images/gallery-11.jpg' },
  { src: '/images/gallery-12.jpg' },
];

export interface Training {
  school: string;
  course: string;
  year: string;
}

export const training: Training[] = [
  { school: 'The Acting Center, Los Angeles', course: 'Scene Study (Ongoing) · Audition Intensive · Breakthrough Intensive', year: '2026' },
  { school: 'PEM Acting School, Los Angeles', course: 'Intensives 1, 2 & 3', year: '2025' },
  { school: 'T. Schreiber Studio, New York', course: 'Shakespeare', year: '2024' },
  { school: 'Juilliard Extension, New York', course: 'From Page to Stage · Scene Study', year: '2023' },
  { school: 'Wallace Acting Studio, Los Angeles', course: 'Audition Training', year: '2020–21' },
  { school: 'Meisner Technique Studio, San Francisco', course: 'Meisner Technique — 2 Years', year: '2018–20' },
];

export const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/its.mickeysingh/' },
  { label: 'IMDb', href: 'https://www.imdb.com/name/nm12288923/' },
  { label: 'Actors Access', href: 'https://resumes.actorsaccess.com/mickey-singh' },
];

export interface Rep {
  category: string;
  agency: string;
  repName: string;
  phone: string;
  email: string;
  address: string;
  website?: string;
}

export const reps: Rep[] = [
  {
    category: 'Talent Agent · Theatrical',
    agency: 'Image Powerhouse Agency',
    repName: 'Kim Loan Duong',
    phone: '818-208-0405',
    email: 'kim@imagepowerhouse.com',
    address: '515 South Flower St., 18th Fl, Los Angeles, CA 90071',
    website: 'https://imagepowerhouse.com',
  },
  {
    category: 'Manager',
    agency: 'MB Talent Management',
    repName: 'Michelle Bee',
    phone: '661-227-9956',
    email: 'mbtalentmgnt@gmail.com',
    address: 'Los Angeles, CA 90046',
  },
  {
    category: 'Talent Agent · Commercial',
    agency: 'LoveTalent Agency',
    repName: 'Jaime Love',
    phone: '323-401-8287',
    email: 'jaime@lovetalent.com',
    address: '1541 Ocean Ave, Suite 200, Santa Monica, CA 90401',
    website: 'https://lovetalent.com',
  },
];
