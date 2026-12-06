/* Update personal links, résumé and project repositories here before publishing. */
window.PORTFOLIO = {
  links: { email: "anjanasunil1909@gmail.com", linkedin: "https://www.linkedin.com/in/anjana-s-b0b7a6281", github: "", resume: "" },
  skills: [
    { title: "Programming & Data", items: ["Python", "Java", "SQL", "OOP", "NumPy", "Pandas"] },
    { title: "AI & Machine Learning", items: ["Machine Learning", "Deep Learning", "Computer Vision", "CNNs", "Transfer Learning", "TensorFlow", "Scikit-learn"] },
    { title: "Development", items: ["HTML · CSS · JavaScript", "React", "TypeScript", "Flask", "FastAPI", "Streamlit", "NLTK"] },
    { title: "GenAI & Tools", items: ["Prompt Engineering", "Ollama", "Gemma", "Git · GitHub", "VS Code", "Jupyter"] }
  ],
  projects: [
    { name: "ResumeAI", subtitle: "AI-powered resume tailoring", status: "In Progress", description: "A resume assistant that extracts details from PDF and DOCX files, compares them with a job description, and suggests tailored content and skills.", focus: "Built with a React and TypeScript interface and a Python API.", image: "project-resumeai.svg", imageAlt: "Concept illustration of a resume document being matched to a job description", tech: ["React", "TypeScript", "FastAPI", "Python"], repo: "" },
    { name: "KTU Mate", subtitle: "AI academic assistant", status: "In Progress", description: "A study assistant concept for KTU learners, with subject-based support, voice interaction, a whiteboard, and study and chat modes.", focus: "A team project exploring AI-supported learning experiences.", image: "project-ktu-mate.svg", imageAlt: "Concept illustration of study notes, a book, and an AI chat bubble", tech: ["AI", "Education", "Voice"], repo: "" },
    { name: "Plant Disease Detection", subtitle: "Computer vision for plant health", status: "Project", description: "A plant leaf image classifier using MobileNetV2 transfer learning, with Grad-CAM visualizations to help explain model predictions.", focus: "The application also explores infection severity and AI-generated treatment suggestions.", image: "project-plant-disease.svg", imageAlt: "Concept illustration of a leaf under a computer vision scan", tech: ["Python", "MobileNetV2", "Transfer Learning", "Grad-CAM"], repo: "" },
    { name: "ReviewLens", subtitle: "Fake review detection", status: "Project", description: "A text classifier that uses TF-IDF unigram and bigram features with Logistic Regression to identify potentially fake reviews.", focus: "Evaluated on 40,432 reviews with a 20% held-out validation split.", image: "project-review-detection.svg", imageAlt: "Concept illustration of a product review being checked for suspicious language", tech: ["Python", "TF-IDF", "Logistic Regression", "NLP"], repo: "" }
  ],
  research: [
    { title: "Natural Language Processing", description: "Language representation, semantic understanding, and how language models behave." },
    { title: "Low-Resource Language AI", description: "Challenges in building AI for languages with limited digital resources, especially Malayalam and Manglish." },
    { title: "AI in Education", description: "How AI might support personalized learning, accessibility, and deeper academic understanding." },
    { title: "Explainable AI", description: "Ways to understand model predictions and interpret their decisions." },
    { title: "Large Language Models", description: "LLMs, prompting, evaluation, hallucination, and reliability." }
  ],
  experience: [
    { date: "2024 — PRESENT", organization: "Pencil Maths", role: "Mathematics Tutor · UK students", description: "Part-time maths tutoring, helping students build confidence and strengthen their problem-solving skills." },
    { date: "2025 — 2026", organization: "IEDC VISAT", role: "Operations Lead & IIC Head", description: "Led operations and supported innovation and entrepreneurship activities at VISAT." },
    { date: "2023 — 2025", organization: "IEDC VISAT", role: "Deputy Operations Lead", description: "Coordinated events and operations for programmes serving 200+ participants." },
    { date: "JUN — SEP 2025", organization: "Algon Solutions", role: "Program Management Intern", description: "Supported programme planning and coordination during a summer internship." },
    { date: "2024 — 2025", organization: "VISAT College Union", role: "Joint Secretary", description: "Helped organize and coordinate student and campus events." },
    { date: "2023 · 2024 · 2025", organization: "NASA Space Apps Challenge", role: "Sub-Lead / Volunteer", description: "Supported event planning and logistics for programmes with 500+ participants." },
    { date: "2024", organization: "Genzee Technologies", role: "Robotics, AI & Embedded Systems Intern", description: "Internship experience working across robotics, AI, and embedded systems." }
  ],
  beyond: [
    { title: "Sport", description: "Placed 2nd and 3rd in sprint events." },
    { title: "Anchoring", description: "Have anchored many events." },
    { title: "Dance & drawing", description: "Creative pursuits beyond my technical work." },
    { title: "Reading", description: "Currently reading Ikigai; Atomic Habits is a favourite." },
    { title: "Language learning", description: "Currently learning Japanese, with an interest in Korean too." }
  ]
};
