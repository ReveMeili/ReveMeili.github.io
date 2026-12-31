import {profile} from './data/portfolio'
import Hero from './sections/Hero';

function App() {
    return (
        <main>
            <Hero profile={profile} />
        </main>
    );
}

export default App;