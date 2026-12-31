function Hero({ profile }) {
    return (
        <section>
            <h1>{profile.name}</h1>
            <h2>{profile.major}</h2>
            <p>{profile.university}</p>
        </section>
    );
}

export default Hero;