import React from 'react';

function Experience(){
    const miExperiencia = [
        {
            cargo: "CEO del perreo",
            empresa: "Factoría del flow",
            ubicacion: "rancagua",
            periodo: "Enero 2024 - Presente",
            responsabilidades: ["Amo y señor de las gatitas mas duras del género",
                "XD",
                "XDDDD"
            ]
        },
        {
            cargo: "DUEÑO",
            empresa: "pagina de memes los memitos",
            ubicacion: "dubai",
            periodo: "Junio 2023 - Diciembre 2023",
            responsabilidades: ["peito",
                "peo",
                "peo2"
            ]
        }
    ]


    return(
        <section className='mb-5'>
            <div className='card shadow-sm'>
                <div className='card-header bg-white'>
                    <h2> Experiencia profecional </h2>
                </div>
                <div className='card-body'>
                    {/* Mapeo experiencias */}
                    {
                        miExperiencia.map((trabajo,index)=>(
                            <h3>{trabajo.cargo}</h3>
                        )
                        )
                    }
                </div>
            </div>
        </section>
    );
}

export default Experience;