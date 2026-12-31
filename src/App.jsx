import {profile, education, experiences, tools, languages, skills} from './data/portfolio'
import Hero from './sections/Hero';
import Education from './sections/education'; 
import Experiences from './sections/experiences';
import Tools from './sections/tools';
import Languages from './sections/languages';
import Skills from './sections/skills';


function App() {
    return (
        <main>
            <Hero profile={profile} />
            <Education education={education} />
            <Experiences experiences={experiences} />
            <Tools tools={tools} />
            <Languages languages={languages} />
            <Skills skills={skills} />
        </main>
    );
}

export default App;