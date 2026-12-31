function Projects ({ projects}){
    return (
        <section>
            <h2>Projects</h2>
            <ul>
                {projects.map(project => (
                    <li key={project.id}>
                        <h3>{project.title}</h3>
                        <p>Category: {project.category}</p>
                        <p>{project.description}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Projects;