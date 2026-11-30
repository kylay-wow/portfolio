const projects = [
    {
        number: "001",
        category: "APPLICATION",
        type: "APPLICATION DEVELOPMENT",
        title: "SirApp",
        description: "SirApp is a platform designed to encourage meaningful interactions between youths and the elderly through accessible community features. I contributed to developing the community-related functions, including creating and viewing communities, and handling user interactions to support a smooth user experience.",
        technologies: ["PYTHON", "FLASK", "BOOTSTRAP", "SQLALCHEMY"]
    },
    {
        number: "002",
        category: "SUSTAINABILITY",
        type: "SUSTAINABILITY CONCEPT",
        title: "HydroLink Corridor",
        description: "HydroLink Corridor is a sustainability concept developed for the CDL-GCNS Young SDG Leaders Award 2026 as part of a four-member team. It proposes sheltered pedestrian corridors that integrate atmospheric water harvesting, greenery and solar-powered fans to improve urban comfort and environmental efficiency.",
        note: "CONCEPTUAL PROPOSAL — NOT PHYSICALLY BUILT"
    },
    {
        number: "003",
        category: "HACKATHON",
        type: "HACKATHON CONCEPT",
        title: "Defend-the-box",
        description: "Defend-the-box is a hackathon concept that gamifies real-world scam scenarios. Players manage a virtual bank account and make decisions to protect their savings from different scams. AI-powered family member consultations provide hints and generate personalised scam scenarios based on different player backgrounds.",
        technologies: ["CYBER AWARENESS", "AI CONCEPT", "IDEATION"]
    }
];

function ProjectCard({ project }) {
    const [expanded, setExpanded] = React.useState(false);

    return (
        <article className="proj-description">

            <div className="project-top">
                <span>PROJECT / {project.number}</span>
                <span className="project-type">{project.type}</span>
            </div>

            <h3>{project.title}</h3>

            <button
                className="project-toggle"
                onClick={() => setExpanded(!expanded)}
                aria-expanded={expanded}
            >
                {expanded ? "SHOW LESS −" : "EXPLORE PROJECT +"}
            </button>

            {expanded && (
                <div className="project-details">
                    <p>{project.description}</p>

                    {project.technologies?.map((tech) => (
                        <span key={tech}>{tech}</span>
                    ))}

                    {project.note && <p>{project.note}</p>}
                </div>
            )}

        </article>
    );
}

function ProjectList() {

    const [activeFilter, setActiveFilter] = React.useState("ALL");

    const filters = [
        "ALL",
        "APPLICATION",
        "SUSTAINABILITY",
        "HACKATHON"
    ];

    const filteredProjects = activeFilter === "ALL"
        ? projects
        : projects.filter(
            project => project.category === activeFilter
        );

    return (
        <div>

            <div className="project-filters">
                {filters.map((filter) => (
                    <button
                        key={filter}
                        className={
                            activeFilter === filter
                                ? "filter-btn active"
                                : "filter-btn"
                        }
                        onClick={() => setActiveFilter(filter)}
                        aria-pressed={activeFilter === filter}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            <div className="proj-container">
                {filteredProjects.map((project) => (
                    <ProjectCard
                        key={project.number}
                        project={project}
                    />
                ))}
            </div>

            <p className="filter-count">
                SHOWING {filteredProjects.length} / {projects.length} PROJECTS
            </p>

        </div>
    );
}

function ContactForm() {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        message: ''
    });

    const [errors, setErrors] = React.useState({});
    const [submitted, setSubmitted] = React.useState(false);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: ''
        }));

        setSubmitted(false);
    }

    function handleSubmit(e) {
        e.preventDefault();

        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required.';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address.';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required.';
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            setSubmitted(true);

            setFormData({
                name: '',
                email: '',
                message: ''
            });
        }
    }

    return (
        <div className="contact-form">
            <h3>SEND ME A MESSAGE.</h3>

            <form onSubmit={handleSubmit} noValidate>

                <div>
                    <label htmlFor="contact-name">NAME</label>
                    <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                    />
                    {errors.name && <p className="form-error">{errors.name}</p>}
                </div>

                <div>
                    <label htmlFor="contact-email">EMAIL</label>
                    <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Your email"
                    />
                    {errors.email && <p className="form-error">{errors.email}</p>}
                </div>

                <div>
                    <label htmlFor="contact-message">MESSAGE</label>
                    <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me what's on your mind..."
                    />
                    {errors.message && <p className="form-error">{errors.message}</p>}
                </div>

                <button
                    type="submit"
                    disabled={
                        !formData.name.trim() ||
                        !formData.email.trim() ||
                        !formData.message.trim()
                    }
                >
                    SEND MESSAGE ↗
                </button>

            </form>

            {submitted && (
                <p className="success-message">
                    Thank you, your message has been received!
                </p>
            )}
        </div>
    );
}

const root = ReactDOM.createRoot(
    document.getElementById("projects-root")
);

const contactRoot = ReactDOM.createRoot(
    document.getElementById("contact-form-root")
);

contactRoot.render(<ContactForm />);

root.render(<ProjectList />);