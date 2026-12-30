import {profile} from './data/portfolio'

function App() {
    return (
        <main>
            <h1>{profile.name}</h1>
            <h2>{profile.major}</h2>
            <p>{profile.university}</p>
        </main>
    );
}

export default App;