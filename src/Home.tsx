import React from "react";

interface HomeProps {
    userName: string;
}

const Home: React.FC<HomeProps> = ({ userName }) => {
    return (
        <div>
            <h2>Bienvenido</h2>
            <p>Tu cabello es tu corona {userName}, nosotros lo haremos brillar. ✨</p> <br />
            <img src="./public/ppl.png" alt="Persona 1" width="700" height="400" />

        </div>
    );
};

export default Home;
