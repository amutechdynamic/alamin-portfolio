export const projectFilters = [
  { label: 'All Projects', value: 'all' },
  { label: 'E-commerce', value: 'ecommerce' },
  { label: 'Educational Applications', value: 'education' },
  { label: 'FinTech', value: 'fintech' },
  { label: 'Other Projects', value: 'other' },
]

export const projects = [
  {
    name: 'WATCHPLUG KANO',
    category: 'ecommerce',
    categoryLabel: 'E-commerce / Online Shopping',
    description:
      'An e-commerce platform designed to showcase and sell fashionable wristwatches and stylish phone covers, providing customers with a convenient online shopping experience for accessories.',
    technologies: [],
    screenshots: [
      { src: '/images/projects/watchplug/homepage.png', alt: 'WatchPlug Kano homepage screenshot' },
      { src: '/images/projects/watchplug/aboutpage.png', alt: 'WatchPlug Kano about page screenshot' },
      { src: '/images/projects/watchplug/contactpage.png', alt: 'WatchPlug Kano contact page screenshot' },
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    name: 'NEELAHS YOGO FURA',
    category: 'other',
    categoryLabel: 'Food Business / Product Website',
    description:
      'A business website for a brand focused on selling Yogo Fura. It provides a digital presence for showcasing the product and helping potential customers discover the business.',
    technologies: [],
    screenshots: [
      { src: '/images/projects/neelahs-yogo-fura/homepage.png', alt: 'Neelahs Yogo Fura homepage screenshot' },
      { src: '/images/projects/neelahs-yogo-fura/aboutpage.png', alt: 'Neelahs Yogo Fura about page screenshot' },
      { src: '/images/projects/neelahs-yogo-fura/contactpage.png', alt: 'Neelahs Yogo Fura contact page screenshot' },
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    name: "AMUQUR'AN",
    category: 'education',
    categoryLabel: 'Educational Technology / Islamic App',
    description:
      'An Islamic learning application designed to support users in reading the Holy Qur’an and improving their Qur’an memorization.',
    technologies: [],
    screenshots: [
      { src: '/images/projects/amuquran/homepage.png', alt: "AmuQur'an homepage screenshot" },
      { src: '/images/projects/amuquran/dashboardpage.png', alt: "AmuQur'an dashboard page screenshot" },
      { src: '/images/projects/amuquran/readpage.png', alt: "AmuQur'an reading page screenshot" },
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    name: 'AMUPAY',
    category: 'fintech',
    categoryLabel: 'FinTech / Digital Payments',
    description:
      'A Nigeria-focused Virtual Top-Up (VTU) platform designed to provide digital payment and top-up services through one platform.',
    status: 'In development',
    technologies: [],
    screenshots: [],
    githubUrl: '',
    liveUrl: '',
  },
]
