import {profile} from './data/portfolio'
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
            <Education education={profile.education} />
            <Experiences experiences={profile.experiences} />
            <Tools tools={profile.tools} />
            <Languages languages={profile.languages} />
            <Skills skills={profile.skills} />
        </main>
    );
}

export default App;