function Tools({ tools}){
    return(
        <section>
            <h2>Tools</h2>
            <ul>
                {tools.map(tool => (
                    <li key={tool.id}>{tool.name}</li>
                ))}
            </ul>
        </section>
    );
}

export default Tools;