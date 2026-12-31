function Experiences({ experiences }) {
    return (
        <section>
            <h2>Experiences</h2>
            <ul>
                {experiences.map(exp => (
                    <li key={exp.id}>
                        <h3>{exp.title}</h3>
                        <p>{exp.Company}</p>
                        <p>{exp.Dates}</p>
                        <p>{exp.description}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Experiences;