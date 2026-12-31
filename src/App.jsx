import {profile, education, experiences, projects,tools, languages, skills, contact} from './data/portfolio'
import Hero from './sections/Hero';
import Education from './sections/Education'; 
import Experiences from './sections/Experiences';
import Tools from './sections/Tools';
import Languages from './sections/Languages';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import Projects from './sections/Projects';


function App() {
    return (
        <main>
            <Hero profile={profile} />
            <Contact contact={contact} />
            <Education education={education} />
            <Experiences experiences={experiences} />
            <Projects projects={projects} />
            <Tools tools={tools} />
            <Languages languages={languages} />
            <Skills skills={skills} />
        </main>
    );
}

export default App;