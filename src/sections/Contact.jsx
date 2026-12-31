function Contact ({ contact}){
    return (
        <section>
            <h2>Contact</h2>
            <ul>
                <li>Email: {contact.email}</li>
                <li>Phone: {contact.phone}</li>
                <li>LinkedIn: <a href={contact.linkedin}>{contact.linkedin}</a></li>
                <li>GitHub: <a href={contact.github}>{contact.github}</a></li>
            </ul>
        </section>
    )
}

export default Contact;