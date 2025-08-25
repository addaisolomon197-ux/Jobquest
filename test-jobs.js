// Sample jobs for testing the search functionality
const sampleJobs = [
    {
        id: 1,
        title: "Senior Software Engineer",
        company: "TechCorp Inc.",
        location: "San Francisco, CA",
        salary: "$120k - $150k",
        type: "fulltime",
        description: "Join our team to build amazing products using modern technologies like React, Node.js, and AWS."
    },
    {
        id: 2,
        title: "UX Designer",
        company: "DesignHub",
        location: "Remote",
        salary: "$90k - $110k",
        type: "remote",
        description: "Create beautiful user experiences for millions of users worldwide. Must be proficient in Figma and Adobe Creative Suite."
    },
    {
        id: 3,
        title: "Frontend Developer",
        company: "WebTech Solutions",
        location: "New York, NY",
        salary: "$80k - $100k",
        type: "fulltime",
        description: "Build responsive web applications using React, TypeScript, and modern CSS frameworks."
    },
    {
        id: 4,
        title: "Backend Engineer",
        company: "CloudBase Inc.",
        location: "Austin, TX",
        salary: "$100k - $130k",
        type: "fulltime",
        description: "Develop scalable backend services using Python, Django, and PostgreSQL."
    },
    {
        id: 5,
        title: "Data Scientist",
        company: "Analytics Pro",
        location: "Remote",
        salary: "$110k - $140k",
        type: "remote",
        description: "Analyze large datasets and build machine learning models using Python, R, and TensorFlow."
    },
    {
        id: 6,
        title: "Product Manager",
        company: "StartupXYZ",
        location: "Seattle, WA",
        salary: "$130k - $160k",
        type: "fulltime",
        description: "Lead product development and strategy for our growing SaaS platform."
    },
    {
        id: 7,
        title: "DevOps Engineer",
        company: "CloudOps Inc.",
        location: "Denver, CO",
        salary: "$95k - $125k",
        type: "fulltime",
        description: "Manage cloud infrastructure and CI/CD pipelines using AWS, Kubernetes, and Docker."
    },
    {
        id: 8,
        title: "Junior Web Developer",
        company: "TechStart LLC",
        location: "Chicago, IL",
        salary: "$60k - $75k",
        type: "fulltime",
        description: "Entry-level position for recent graduates. Work with modern web technologies and grow your skills."
    }
];

// Save sample jobs to localStorage
localStorage.setItem('postedJobs', JSON.stringify(sampleJobs));
console.log('Sample jobs loaded for testing!');
