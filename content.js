/* Update personal links, résumé and project repositories here before publishing. */
window.PORTFOLIO = {
  links: { email: "anjanasunil1909@gmail.com", linkedin: "https://www.linkedin.com/in/anjana-s-b0b7a6281", github: "", resume: "" },
  skills: [
    { title: "Programming & Data", items: ["Python", "SQL", "NumPy", "Pandas"] },
    { title: "Machine Learning & AI", items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "Scikit-learn", "TensorFlow / Keras"] },
    { title: "AI Application Development", items: ["Flask", "Streamlit", "AI-powered applications", "Model integration"] },
    { title: "Tools & Technologies", items: ["Git", "GitHub", "VS Code", "Ollama"] }
  ],
  projects: [
    { name: "ResumeAI", subtitle: "AI-powered resume tailoring", status: "In development", description: "A local-first application that analyzes a resume against a job description to generate tailored resume content and relevant follow-up questions.", focus: "Local LLM integration with a privacy-aware workflow.", image: "assets/project-resumeai.svg", imageAlt: "Concept illustration of a resume document being matched to a job description", tech: ["React", "TypeScript", "FastAPI", "Python", "Ollama"], repo: "" },
    { name: "KTU Mate", subtitle: "AI Manglish academic assistant", status: "In development · Team project", description: "An academic assistant concept for KTU students, structured around semesters, subjects, modules, and topics.", focus: "Planned: notes, Manglish explanations, voice interaction, whiteboard-style explanations, doubt clarification, and mark-based questions.", image: "assets/project-ktu-mate.svg", imageAlt: "Concept illustration of study notes, a book, and an AI chat bubble", tech: ["AI", "Education", "Manglish"], repo: "" },
    { name: "Plant Disease Detection", subtitle: "Image classification & explainability", status: "Project", description: "A computer vision project exploring plant disease classification with a Streamlit interface.", focus: "Experiments include SVM and MobileNetV2; reported results are approximately 88–90% across developed experiments, with model-specific metrics to be confirmed before publication.", image: "assets/project-plant-disease.svg", imageAlt: "Concept illustration of a leaf under a computer vision scan", tech: ["Python", "MobileNetV2", "SVM", "Grad-CAM", "Streamlit"], repo: "" },
    { name: "Fake Review Detection", subtitle: "Text classification", status: "Project", description: "A machine learning project that classifies potentially fake product reviews through text preprocessing and model evaluation.", focus: "TF-IDF features with Logistic Regression; no unverified accuracy claim.", image: "assets/project-review-detection.svg", imageAlt: "Concept illustration of a product review being checked for suspicious language", tech: ["Python", "TF-IDF", "Logistic Regression", "Streamlit"], repo: "" }
  ],
  research: [
    { title: "Natural Language Processing", description: "Language representation, semantic understanding, and how language models behave." },
    { title: "Low-Resource Language AI", description: "Challenges in building AI for languages with limited digital resources, especially Malayalam and Manglish." },
    { title: "AI in Education", description: "How AI might support personalized learning, accessibility, and deeper academic understanding." },
    { title: "Explainable AI", description: "Ways to understand model predictions and interpret their decisions." },
    { title: "Large Language Models", description: "LLMs, prompting, evaluation, hallucination, and reliability." }
  ],
  experience: [
    { date: "PART-TIME", organization: "Pencil Maths", role: "Mathematics Tutor · UK students", description: "Part-time mathematics tutoring for students in the UK." },
    { date: "MAR 2025 — 2026", organization: "IEDC VISAT", role: "Operations Lead & IIC Head", description: "Operations and coordination responsibilities. Add a concise verified contribution before publishing." },
    { date: "2023 — 2025", organization: "IEDC VISAT", role: "Deputy Operations Officer", description: "Supported operations. Add a concise verified contribution before publishing." },
    { date: "JUN — SEP 2025", organization: "ALGON", role: "Program Management Intern", description: "Program management internship. Add verified scope or outcomes before publishing." },
    { date: "2024 — PRESENT", organization: "VISAT College Union", role: "Joint Secretary", description: "Tenure is marked for verification in the supplied brief; confirm dates before publishing." },
    { date: "2023 · 2024 · 2025", organization: "NASA Space Apps Challenge", role: "Sub-Lead / Volunteer", description: "Participation across three years. Confirm role and contributions for each event before publishing." }
  ],
  beyond: [
    { title: "Sport", description: "Placed 2nd and 3rd in sprint events." },
    { title: "Anchoring", description: "Have anchored many events." },
    { title: "Dance & drawing", description: "Creative pursuits beyond my technical work." },
    { title: "Reading", description: "Currently reading Ikigai; Atomic Habits is a favourite." },
    { title: "Language learning", description: "Currently learning Japanese, with an interest in Korean too." }
  ]
};
