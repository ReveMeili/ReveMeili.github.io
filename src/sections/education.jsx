function Education({ education }) {
    return (
        <section>
            <h2>Education</h2>
            <ul>
                {education.map(edu => (
                    <li key={edu.id}>
                        <strong>{edu.school}</strong> - {edu.degree} in {edu.major} ({edu.graduation})
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Education;