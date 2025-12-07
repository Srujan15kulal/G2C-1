// Companies Data
export const FALLBACK_COMPANIES: Record<string, any[]> = {
    'Computer Science': [
        { id: 'google', name: 'Google', logo: '🔵', description: 'Search & AI', rating: 4.8 },
        { id: 'microsoft', name: 'Microsoft', logo: '🟦', description: 'Cloud & OS', rating: 4.7 },
        { id: 'amazon', name: 'Amazon', logo: '📦', description: 'E-commerce & AWS', rating: 4.6 },
        { id: 'meta', name: 'Meta', logo: '♾️', description: 'Social & VR', rating: 4.5 },
        { id: 'netflix', name: 'Netflix', logo: '🎬', description: 'Streaming', rating: 4.7 },
        { id: 'adobe', name: 'Adobe', logo: '🎨', description: 'Creative Software', rating: 4.6 },
        { id: 'salesforce', name: 'Salesforce', logo: '☁️', description: 'CRM', rating: 4.5 },
        { id: 'oracle', name: 'Oracle', logo: '🔴', description: 'Database', rating: 4.3 }
    ],
    'Electronics & Communication': [
        { id: 'intel', name: 'Intel', logo: '🔵', description: 'Processors', rating: 4.6 },
        { id: 'qualcomm', name: 'Qualcomm', logo: '📶', description: 'Wireless', rating: 4.5 },
        { id: 'nvidia', name: 'NVIDIA', logo: '🟢', description: 'GPU & AI', rating: 4.8 },
        { id: 'texas-instruments', name: 'Texas Instruments', logo: '📟', description: 'Semiconductors', rating: 4.4 },
        { id: 'amd', name: 'AMD', logo: '🟥', description: 'Processors', rating: 4.5 },
        { id: 'cisco', name: 'Cisco', logo: '🌐', description: 'Networking', rating: 4.4 },
        { id: 'samsung', name: 'Samsung', logo: '📱', description: 'Electronics', rating: 4.5 },
        { id: 'apple', name: 'Apple', logo: '🍎', description: 'Consumer Electronics', rating: 4.9 }
    ],
    'Mechanical Engineering': [
        { id: 'tesla', name: 'Tesla', logo: '🚗', description: 'EV & Robotics', rating: 4.7 },
        { id: 'boeing', name: 'Boeing', logo: '✈️', description: 'Aerospace', rating: 4.5 },
        { id: 'general-electric', name: 'General Electric', logo: '⚡', description: 'Power & Aviation', rating: 4.4 },
        { id: 'ford', name: 'Ford', logo: '🚙', description: 'Automotive', rating: 4.3 },
        { id: 'siemens', name: 'Siemens', logo: '🏭', description: 'Industrial Automation', rating: 4.5 },
        { id: 'caterpillar', name: 'Caterpillar', logo: '🚜', description: 'Construction Equipment', rating: 4.4 },
        { id: 'spacex', name: 'SpaceX', logo: '🚀', description: 'Space Exploration', rating: 4.8 },
        { id: 'bmw', name: 'BMW', logo: '🏎️', description: 'Automotive', rating: 4.6 }
    ],
    'Civil Engineering': [
        { id: 'larsen-toubro', name: 'L&T', logo: '🏗️', description: 'Construction', rating: 4.5 },
        { id: 'aecom', name: 'AECOM', logo: '🌉', description: 'Infrastructure', rating: 4.4 },
        { id: 'bechtel', name: 'Bechtel', logo: '👷', description: 'Engineering', rating: 4.3 },
        { id: 'jacobs', name: 'Jacobs', logo: '📐', description: 'Solutions', rating: 4.4 },
        { id: 'vinci', name: 'VINCI', logo: '🏢', description: 'Concessions', rating: 4.5 },
        { id: 'fluor', name: 'Fluor', logo: '🏭', description: 'EPC', rating: 4.2 },
        { id: 'skanska', name: 'Skanska', logo: '🏘️', description: 'Development', rating: 4.3 },
        { id: 'bouygues', name: 'Bouygues', logo: '🏗️', description: 'Construction', rating: 4.4 }
    ],
    'Electrical Engineering': [
        { id: 'general-electric', name: 'General Electric', logo: '⚡', description: 'Power Systems', rating: 4.5 },
        { id: 'siemens', name: 'Siemens', logo: '🔌', description: 'Electrical Engineering', rating: 4.6 },
        { id: 'abb', name: 'ABB', logo: '⚙️', description: 'Automation & Power', rating: 4.4 },
        { id: 'schneider', name: 'Schneider Electric', logo: '💡', description: 'Energy Management', rating: 4.5 },
        { id: 'eaton', name: 'Eaton', logo: '🔋', description: 'Power Management', rating: 4.3 },
        { id: 'tesla-energy', name: 'Tesla Energy', logo: '⚡', description: 'Renewable Energy', rating: 4.7 },
        { id: 'hitachi', name: 'Hitachi', logo: '🏭', description: 'Industrial Systems', rating: 4.4 },
        { id: 'emerson', name: 'Emerson', logo: '🔧', description: 'Automation Solutions', rating: 4.3 }
    ],
    'Information Technology': [
        { id: 'google', name: 'Google', logo: '🔵', description: 'Search & Cloud', rating: 4.8 },
        { id: 'microsoft', name: 'Microsoft', logo: '🟦', description: 'Cloud & Software', rating: 4.7 },
        { id: 'amazon', name: 'Amazon', logo: '📦', description: 'E-commerce & AWS', rating: 4.6 },
        { id: 'ibm', name: 'IBM', logo: '🔷', description: 'Enterprise IT', rating: 4.4 },
        { id: 'accenture', name: 'Accenture', logo: '💼', description: 'IT Consulting', rating: 4.5 },
        { id: 'tcs', name: 'TCS', logo: '🌟', description: 'IT Services', rating: 4.3 },
        { id: 'infosys', name: 'Infosys', logo: '🔶', description: 'Digital Services', rating: 4.4 },
        { id: 'wipro', name: 'Wipro', logo: '🌐', description: 'IT Solutions', rating: 4.2 }
    ],
    'Chemical Engineering': [
        { id: 'dow', name: 'Dow', logo: '⚗️', description: 'Materials Science', rating: 4.5 },
        { id: 'basf', name: 'BASF', logo: '🧪', description: 'Chemical Solutions', rating: 4.6 },
        { id: 'dupont', name: 'DuPont', logo: '🔬', description: 'Specialty Products', rating: 4.4 },
        { id: 'sabic', name: 'SABIC', logo: '🏭', description: 'Petrochemicals', rating: 4.3 },
        { id: 'lyondellbasell', name: 'LyondellBasell', logo: '🛢️', description: 'Plastics & Chemicals', rating: 4.4 },
        { id: 'exxonmobil', name: 'ExxonMobil', logo: '⛽', description: 'Petroleum & Gas', rating: 4.5 },
        { id: 'shell', name: 'Shell', logo: '🐚', description: 'Energy & Chemicals', rating: 4.4 },
        { id: '3m', name: '3M', logo: '📋', description: 'Science & Innovation', rating: 4.6 }
    ],
    'Biotechnology': [
        { id: 'pfizer', name: 'Pfizer', logo: '💊', description: 'Pharmaceuticals', rating: 4.6 },
        { id: 'moderna', name: 'Moderna', logo: '🧬', description: 'mRNA Therapeutics', rating: 4.7 },
        { id: 'genentech', name: 'Genentech', logo: '🔬', description: 'Biopharmaceuticals', rating: 4.5 },
        { id: 'amgen', name: 'Amgen', logo: '⚕️', description: 'Biotechnology', rating: 4.5 },
        { id: 'gilead', name: 'Gilead Sciences', logo: '🧪', description: 'Biopharmaceuticals', rating: 4.4 },
        { id: 'biogen', name: 'Biogen', logo: '🧠', description: 'Neuroscience', rating: 4.4 },
        { id: 'illumina', name: 'Illumina', logo: '🧬', description: 'Genomics', rating: 4.6 },
        { id: 'thermo-fisher', name: 'Thermo Fisher', logo: '🔬', description: 'Life Sciences', rating: 4.5 }
    ]
};

// Skills Data
export const FALLBACK_SKILLS: Record<string, any[]> = {
    'Computer Science': [
        { id: 'python', name: 'Python', category: 'Programming', level: 'Intermediate' },
        { id: 'java', name: 'Java', category: 'Programming', level: 'Intermediate' },
        { id: 'react', name: 'React', category: 'Web Dev', level: 'Intermediate' },
        { id: 'sql', name: 'SQL', category: 'Database', level: 'Intermediate' },
        { id: 'aws', name: 'AWS', category: 'Cloud', level: 'Beginner' },
        { id: 'docker', name: 'Docker', category: 'DevOps', level: 'Beginner' },
        { id: 'git', name: 'Git', category: 'Tools', level: 'Intermediate' },
        { id: 'algorithms', name: 'Algorithms', category: 'CS Core', level: 'Advanced' },
        { id: 'system-design', name: 'System Design', category: 'Architecture', level: 'Advanced' },
        { id: 'nodejs', name: 'Node.js', category: 'Web Dev', level: 'Intermediate' },
        { id: 'linux', name: 'Linux', category: 'OS', level: 'Intermediate' },
        { id: 'machine-learning', name: 'Machine Learning', category: 'AI', level: 'Beginner' }
    ],
    'Electronics & Communication': [
        { id: 'verilog', name: 'Verilog', category: 'Hardware', level: 'Intermediate' },
        { id: 'embedded-c', name: 'Embedded C', category: 'Programming', level: 'Advanced' },
        { id: 'matlab', name: 'MATLAB', category: 'Simulation', level: 'Intermediate' },
        { id: 'pcb-design', name: 'PCB Design', category: 'Hardware', level: 'Intermediate' },
        { id: 'fpga', name: 'FPGA', category: 'Hardware', level: 'Advanced' },
        { id: 'iot', name: 'IoT', category: 'Networking', level: 'Beginner' },
        { id: 'signal-processing', name: 'DSP', category: 'Theory', level: 'Advanced' },
        { id: 'arduino', name: 'Arduino', category: 'Prototyping', level: 'Beginner' },
        { id: 'python', name: 'Python', category: 'Scripting', level: 'Intermediate' },
        { id: 'analog-circuit', name: 'Analog Circuits', category: 'Hardware', level: 'Advanced' },
        { id: 'networking', name: 'Networking', category: 'Communication', level: 'Intermediate' },
        { id: 'vlsi', name: 'VLSI', category: 'Hardware', level: 'Advanced' }
    ],
    'Mechanical Engineering': [
        { id: 'solidworks', name: 'SolidWorks', category: 'CAD', level: 'Intermediate' },
        { id: 'ansys', name: 'ANSYS', category: 'Simulation', level: 'Advanced' },
        { id: 'autocad', name: 'AutoCAD', category: 'Drafting', level: 'Intermediate' },
        { id: 'matlab', name: 'MATLAB', category: 'Computation', level: 'Intermediate' },
        { id: 'thermodynamics', name: 'Thermodynamics', category: 'Core', level: 'Advanced' },
        { id: 'robotics', name: 'Robotics', category: 'Mechatronics', level: 'Beginner' },
        { id: 'manufacturing', name: 'Manufacturing', category: 'Production', level: 'Intermediate' },
        { id: 'fluid-mechanics', name: 'Fluid Mechanics', category: 'Core', level: 'Advanced' },
        { id: 'python', name: 'Python', category: 'Scripting', level: 'Beginner' },
        { id: 'gd-t', name: 'GD&T', category: 'Design', level: 'Intermediate' },
        { id: 'fea', name: 'FEA', category: 'Analysis', level: 'Advanced' },
        { id: '3d-printing', name: '3D Printing', category: 'Prototyping', level: 'Beginner' }
    ]
};

// Roadmap Data
export const FALLBACK_ROADMAP: Record<string, any> = {
    'Computer Science': {
        "Year 1": {
            "focus": "Foundations of CS",
            "skills": ["C/C++", "Mathematics", "Digital Logic", "Communication Skills"],
            "projects": ["Simple Calculator", "Library Management System (Console)", "Personal Portfolio"]
        },
        "Year 2": {
            "focus": "Data Structures & Algorithms",
            "skills": ["Java/Python", "DSA", "DBMS", "Web Basics (HTML/CSS/JS)"],
            "projects": ["Task Manager App", "Blog Website", "Sudoku Solver"]
        },
        "Year 3": {
            "focus": "Advanced Tech & Specialization",
            "skills": ["Full Stack Dev", "OS", "Networks", "Cloud Basics"],
            "projects": ["E-commerce Platform", "Real-time Chat App", "Weather Dashboard"]
        },
        "Year 4": {
            "focus": "Industry Readiness",
            "skills": ["System Design", "DevOps", "AI/ML Basics", "Interview Prep"],
            "projects": ["Capstone Project (AI/Cloud)", "Open Source Contribution", "Internship"]
        }
    },
    'Electronics & Communication': {
        "Year 1": {
            "focus": "Engineering Basics",
            "skills": ["Mathematics", "Physics", "Basic Electronics", "C Programming"],
            "projects": ["LED Blinking Circuit", "Simple Power Supply", "Line Follower Robot"]
        },
        "Year 2": {
            "focus": "Core Electronics",
            "skills": ["Circuit Analysis", "Digital Electronics", "Signals & Systems", "MATLAB"],
            "projects": ["Digital Clock", "Temperature Sensor", "Audio Amplifier"]
        },
        "Year 3": {
            "focus": "Communication & Embedded",
            "skills": ["Microcontrollers", "Analog Comm", "Embedded C", "PCB Design"],
            "projects": ["Home Automation System", "FM Transmitter", "Traffic Light Controller"]
        },
        "Year 4": {
            "focus": "Advanced Systems",
            "skills": ["VLSI", "Wireless Comm", "IoT", "FPGA"],
            "projects": ["Smart Agriculture System", "Gesture Controlled Robot", "5G Simulation"]
        }
    }
};

export const FALLBACK_CERTIFICATES = [
    {
        id: 'aws-cp',
        title: 'AWS Cloud Practitioner',
        provider: 'AWS',
        category: 'cloud',
        difficulty: 'Beginner',
        duration: '3-4 weeks',
        cost: '$100',
        description: 'Foundational understanding of AWS Cloud concepts, security, and services.',
        url: 'https://aws.amazon.com/certification/',
        priority: 'High'
    },
    {
        id: 'google-da',
        title: 'Google Data Analytics',
        provider: 'Google',
        category: 'data-science',
        difficulty: 'Beginner',
        duration: '6 months',
        cost: 'Free',
        description: 'Learn data analysis with R, SQL, and Tableau.',
        url: 'https://grow.google/certificates/data-analytics/',
        priority: 'Medium'
    },
    {
        id: 'meta-fe',
        title: 'Meta Front-End Developer',
        provider: 'Meta',
        category: 'programming',
        difficulty: 'Intermediate',
        duration: '7 months',
        cost: 'Free',
        description: 'Launch a career as a front-end developer.',
        url: 'https://www.coursera.org/professional-certificates/meta-front-end-developer',
        priority: 'High'
    },
    {
        id: 'cisco-ccna',
        title: 'Cisco CCNA',
        provider: 'Cisco',
        category: 'networking',
        difficulty: 'Intermediate',
        duration: '6 months',
        cost: '$300',
        description: 'Fundamentals of network fundamentals, network access, IP connectivity.',
        url: 'https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html',
        priority: 'High'
    },
    {
        id: 'comptia-sec',
        title: 'CompTIA Security+',
        provider: 'CompTIA',
        category: 'cybersecurity',
        difficulty: 'Intermediate',
        duration: '3 months',
        cost: '$370',
        description: 'Core cybersecurity skills and knowledge.',
        url: 'https://www.comptia.org/certifications/security',
        priority: 'High'
    }
];

export const FALLBACK_TOPICS: Record<string, string[]> = {
    'Computer Science': [
        'Programming Basics', 'Data Structures', 'Algorithms', 'Database Systems',
        'Web Development', 'Machine Learning', 'Computer Networks', 'Operating Systems',
        'Software Engineering', 'Cybersecurity'
    ],
    'Electronics & Communication': [
        'Circuit Theory', 'Digital Electronics', 'Analog Communication', 'Digital Communication',
        'Microprocessors', 'Signals & Systems', 'Control Systems', 'VLSI Design',
        'Embedded Systems', 'Electromagnetics'
    ],
    'Mechanical Engineering': [
        'Thermodynamics', 'Fluid Mechanics', 'Strength of Materials', 'Machine Design',
        'Manufacturing Process', 'Heat Transfer', 'Theory of Machines', 'Industrial Engineering',
        'Automobile Engineering', 'Robotics'
    ],
    'Civil Engineering': [
        'Structural Analysis', 'Geotechnical Engineering', 'Fluid Mechanics', 'Surveying',
        'Transportation Engineering', 'Environmental Engineering', 'Concrete Technology',
        'Construction Management', 'Hydrology', 'Steel Structures'
    ],
    'Chemical Engineering': [
        'Chemical Reaction Engineering', 'Process Control', 'Thermodynamics', 'Fluid Mechanics',
        'Heat Transfer', 'Mass Transfer', 'Process Design', 'Chemical Plant Design',
        'Petroleum Refining', 'Polymer Engineering'
    ],
    'Biotechnology': [
        'Molecular Biology', 'Genetics', 'Biochemistry', 'Microbiology',
        'Cell Biology', 'Immunology', 'Bioprocess Engineering', 'Genetic Engineering',
        'Bioinformatics', 'Pharmaceutical Biotechnology'
    ]
};
