function Languages({ languages }) {
    return (
        <section>
            <h2>Languages</h2>
            <ul>
                {languages.map(language => (
                    <li key={language.id}>{language.name}</li>
                ))}
            </ul>
        </section>
    );
}

export default Languages;