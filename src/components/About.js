import React from "react";

function About (){
    const miDescripcion = `Twice stan, weno pa los completos, con experiencia en mario kart
    mui weno pal amongas`;

    return(
        <section className='mb-5'>
            <div className="card shadow-sm">
                <div className="card-header bg-white">
                    <h2 className="h4 mb-0 text-primary"> Acerca de mi </h2>
                </div>
                <div className="card-body">
                    <p className="card-text lead mb-0">
                        {miDescripcion}
                    </p>
                </div>
            </div>
        </section>
    )

}

export default About;