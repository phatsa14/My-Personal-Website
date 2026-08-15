export const projectCategories = ['All', 'Web', 'Data', 'System', 'Automation', 'Academic'];

export const projects = [
  {
    name: 'Stock Count Scanner',
    category: 'Automation',
    imageType: 'barcode',
    description: 'Barcode scanning and stock-count data collection for inventory checking.',
    problem: 'Manual stock counting can be slow and inconsistent when data is collected across many items.',
    solution:
      'A lightweight scanner workflow that records barcode data into a structured form for easier checking and reporting.',
    technologies: ['Google Apps Script', 'JavaScript', 'ZXing', 'Google Forms'],
    features: ['Barcode scanning', 'Form-based data capture', 'Stock count records', 'Easy export for review'],
    githubUrl: 'https://github.com/YOUR_USERNAME',
    demoUrl: '#',
  },
  {
    name: 'VAS Productivity Tracking',
    category: 'Data',
    imageType: 'chart',
    description: 'Tracking VAS scanning and productivity information for process performance review.',
    problem: 'Productivity and working-time information is hard to understand when it is scattered or manually checked.',
    solution:
      'A tracking concept that collects scan and time information so teams can analyze activity and process performance.',
    technologies: ['Excel', 'Google Sheets', 'Data Analysis', 'Reporting'],
    features: ['Productivity tracking', 'Working-time analysis', 'Process visibility', 'Reporting dashboard concept'],
    githubUrl: 'https://github.com/YOUR_USERNAME',
    demoUrl: '#',
  },
  {
    name: 'Daily Expense Tracker',
    category: 'Automation',
    imageType: 'wallet',
    description: 'A personal expense tracker to improve money awareness through simple data collection.',
    problem: 'Personal spending is easy to lose track of without a simple habit and visible summary.',
    solution:
      'A form-based expense tracker with Apps Script and visualization to review spending patterns.',
    technologies: ['Google Forms', 'Google Apps Script', 'Data visualization'],
    features: ['Expense logging', 'Category tracking', 'Monthly summaries', 'Personal finance awareness'],
    githubUrl: 'https://github.com/YOUR_USERNAME',
    demoUrl: '#',
  },
  {
    name: 'Student CRUD System',
    category: 'Academic',
    imageType: 'users',
    description: 'A student management CRUD application built as a foundational academic project.',
    problem: 'Student records need basic create, read, update, and delete operations in a structured interface.',
    solution:
      'A simple web application connected to MySQL for practicing database-backed web development.',
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    features: ['Create student records', 'Update student data', 'Delete records', 'Search and list students'],
    githubUrl: 'https://github.com/YOUR_USERNAME',
    demoUrl: '#',
  },
  {
    name: 'Car Management CRUD/API',
    category: 'Web',
    imageType: 'car',
    description: 'A Laravel/PHP car management project with CRUD and REST API practice.',
    problem: 'A system needs structured endpoints and data operations for managing car information.',
    solution:
      'A CRUD/API practice project that connects Laravel, MySQL, and REST-style routes.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'REST API'],
    features: ['CRUD operations', 'REST API structure', 'Database connection', 'Backend route practice'],
    githubUrl: 'https://github.com/YOUR_USERNAME',
    demoUrl: '#',
  },
];
