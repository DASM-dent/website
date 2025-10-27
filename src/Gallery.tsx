import React from "react";

const Gallery: React.FC = () => {
    return (
        <div>
            <h2>Galería</h2>
            <p>Explora nuestras imágenes y contenido multimedia.</p> <br />
            <img src="./public/frente.png" alt="Frente del local" width="700" height="350" />
            <img src="./public/f0.png" alt="Recepción del local" width="700" height="350" />
            <img src="./public/f1.png" alt="Imagen 1" width="700" height="350" />
            <img src="./public/f2.png" alt="Imagen 2" width="700" height="350" />
            <img src="./public/f3.png" alt="Imagen 3" width="700" height="350" />
            <img src="./public/f4.png" alt="Imagen 4" width="700" height="350" />
        </div>
    );
};

export default Gallery;

