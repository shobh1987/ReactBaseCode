import reactLogo from '../assets/images/react.svg'
import viteLogo from '../assets/images/vite.svg'
import heroImg from '../assets/images/hero.png'

const HomePage = () => {
    return (
        <section id="center">
            <div className="hero">
                <img src={heroImg} className="base" width="170" height="179" alt="" />
                <img src={reactLogo} className="framework" alt="React logo" />
                <img src={viteLogo} className="vite" alt="Vite logo" />
            </div>
            <div>
                <h1>Welcome to React Base Code</h1>
            </div>
        </section>
    );
}

export default HomePage;