import brainImg from '../assets/projects/brain.png';
import irisImg from '../assets/projects/iris.png';
import parkinsonImg from '../assets/projects/parkinson.png';
import nirvahaImg from '../assets/projects/nirvaha.png';
import encoderImg from '../assets/projects/encoder.png';

export const portfolioData = {
  hero: {
    name: "Rishith Reddy Bolledla",
    title: "ML & Full-Stack Developer",
    tagline: "Passionate about creating AI-driven solutions and modern web experiences.",
    resumeUrl: "#", // Add your actual resume URL later
  },
  about: {
    description: "I am a motivated and forward-thinking developer with hands-on experience in technology and problem-solving. Skilled in developing intelligent, data-driven solutions using modern tools and programming languages. I am eager to apply my technical expertise, learn continuously, and contribute to meaningful projects."
  },
  skills: {
    languages: ["Python", "Java", "C", "C++", "SQL"],
    frontend: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
    backend: ["Node.js", "Express.js"],
    tools: ["Git & GitHub", "VS Code", "Machine Learning", "Cloud Applications"],
    softSkills: ["Team Collaboration", "Leadership", "Management", "Problem Solving"]
  },
  experience: [
    {
      id: 1,
      role: "Content and Social Media Co-Lead",
      company: "GDG On Campus | B V Raju Institute of Technology",
      duration: "Dec 2025 - Present",
      location: "India",
      description: "Leading content creation and social media strategies, promoting technical events, and increasing community engagement on campus.",
      link: "https://www.linkedin.com/in/rishith-reddy-bolledla"
    },
    {
      id: 2,
      role: "AI Developer Intern – Summer of AI 2025",
      company: "Swecha Telangana",
      duration: "May 2025 – July 2025",
      location: "Hybrid",
      description: "Selected for the Summer of AI 2025 program organized by VISWAM.AI. Worked on AI projects using Python and open-source tools. Collaborated with developers on real-world AI systems and software development workflows. Gained practical experience in DevOps practices and AI engineering fundamentals.",
      link: "https://www.linkedin.com/in/rishith-reddy-bolledla"
    },
    {
      id: 3,
      role: "Web Developer",
      company: "RGESIndia · Internship",
      duration: "Apr 2025 - May 2025 · 2 mos",
      location: "Hyderabad, Telangana, India · Remote",
      description: "Developed and maintained responsive web applications, improving UI/UX and integrating RESTful APIs to enhance functionality.",
      link: "https://www.linkedin.com/in/rishith-reddy-bolledla"
    },
    {
      id: 4,
      role: "Contributor",
      company: "GirlScript Summer of Code",
      duration: "Sep 2024 - Nov 2024",
      location: "Pune, Maharashtra, India",
      description: "Contributed to multiple open-source projects, resolved issues, and successfully collaborated with other developers in a remote environment.",
      link: "https://www.linkedin.com/in/rishith-reddy-bolledla"
    }
  ],
  education: [
    {
      id: 1,
      degree: "B.Tech in Computer Science and Engineering",
      institution: "B.V. Raju Institute of Technology (BVRIT)",
      duration: "Expected 2027",
      details: "CGPA: 8.84"
    },
    {
      id: 2,
      degree: "Intermediate Education",
      institution: "Excellencia Junior College",
      duration: "2021 - 2023",
      details: "CGPA: 9.14"
    },
    {
      id: 3,
      degree: "10th Standard",
      institution: "Vikas The Concept School",
      duration: "2021", // Completed before intermediate
      details: "Percentage: 91.8%"
    }
  ],
  projects: [
    {
      id: 1,
      title: "Brain Tumor Detection & Diagnosis",
      image: brainImg,
      description: "Deep learning model using CNN and transfer learning to detect and classify brain tumors from MRI scans with high accuracy. Implemented preprocessing and data augmentation.",
      tags: ["Python", "Deep Learning", "CNN", "Machine Learning"],
      github: "https://github.com/Rishith1705",
      demo: ""
    },
    {
      id: 2,
      title: "Iris-Based Multi-Disease Prediction",
      image: irisImg,
      description: "Built a few-shot learning model for classification using MBSIF Siamese Networks. Improved accuracy on limited iris data with meta-learning and contrastive loss.",
      tags: ["Python", "Siamese Networks", "Few-Shot Learning"],
      github: "https://github.com/Rishith1705",
      demo: ""
    },
    {
      id: 3,
      title: "Parkinson’s Disease Detection Model",
      image: parkinsonImg,
      description: "Designed a data-driven model using machine learning to detect Parkinson's. Applied feature extraction and classification to improve diagnostic reliability.",
      tags: ["Machine Learning", "Data Analysis", "Python"],
      github: "https://github.com/Rishith1705",
      demo: ""
    },
    {
      id: 4,
      title: "Nirvaha Wellness Platform",
      image: nirvahaImg,
      description: "Prototype focused on personal wellness based on ancient Indian wisdom. Presented as a finalist at Ground Reality Pitching Competition at BITS Pilani Hyderabad.",
      tags: ["Web Dev", "Prototyping", "UI/UX"],
      github: "https://github.com/Rishith1705",
      demo: ""
    }
  ],
  research: [
    {
      id: 1,
      title: "Prior-Experience-Based-Unified-Encoder-Approach-for-Efficient-Image-Text-Retrieval",
      topic: "Remote Sensing Image Text Retrieval (RSITR)",
      description: "Our objective is to simplify remote sensing (RS) image-text retrieval by replacing distinct visual (Swin) and text (BERT) models with a unified architecture. By utilizing a single CLIP (Contrastive Language-Image Pre-training) model, we map both text and images into a shared multi-modal feature space using one cohesive encoder. This combined architecture seamlessly handles both image-to-text and text-to-image conversions simultaneously. The resulting framework computes cosine similarity between embeddings directly, offering significant benefits in computational efficiency and overall model simplicity.",
      tags: ["CLIP", "Computer Vision", "Remote Sensing", "NLP", "Deep Learning"]
    }
  ],
  certifications: [
    "Salesforce Certified Agentforce Specialist",
    "AWS Cloud Practitioner Essentials",
    "NPTEL – Programming in Java (Silver Elite Certificate)",
    "CLA: Programming Essentials in C",
    "Code Chef - 500 Difficulty Rating",
    "SQL (Intermediate) & Python (Basic) Hackerrank"
  ],
  achievements: [
    {
      id: 1,
      title: "Top 10 Finalist at Launchpad's Ground Reality Competition",
      organization: "BITS Pilani, Hyderabad Campus",
      date: "Recent", // You can update this to the exact date if needed
      description: "Secured a top 10 spot among 30 of the nation's best teams in the semi-finals for the Nirvaha project. Received overwhelming audience and judge support for our vision of holistic well-being, gaining valuable collaborations and mentorship from senior professionals.",
      link: "https://www.linkedin.com/in/rishith-reddy-bolledla"
    },
    {
      id: 2,
      title: "1st Place in Shark Tank – Promethean",
      organization: "B.V. Raju Institute of Technology (BVRIT)",
      date: "Recent", // You can update this to the exact date if needed
      description: "Secured 1st Place by reviving and pitching a failed company concept with an improved business model and market strategy.",
      link: "https://www.linkedin.com/in/rishith-reddy-bolledla"
    }
  ],
  contact: {
    email: "rishithreddy840@gmail.com",
    linkedin: "https://www.linkedin.com/in/rishith-reddy-bolledla",
    github: "https://github.com/Rishith1705"
  }
};
