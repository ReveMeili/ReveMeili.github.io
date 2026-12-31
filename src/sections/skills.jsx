function Skills({ skills }) {
    return (
        <section>
            <h2>Skills</h2>
            <ul>
                {skills.map(skill => (
                    <li key={skill.id}>{skill.name}</li>
                ))}
            </ul>
        </section>
    );
}

export default Skills;