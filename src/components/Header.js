import React from "react";

function Header()
{
    const name = "Samuel Parra";
    const titulo = "Lokotron";
    const pfp = "https://telefe-static.akamaized.net/media/18206492/enzo7ohu0aa_whq.jpg?height=360&mode=crop";
    const ubicacion = "Norea del korte";
    // Aquí se pondrían los conectores a la base de datos
    
    return (
        <header className="bg-primary text-white py-5">
            <div className="container">
                <div className="row align-items-center">
                    {/* Foto de perfil  --los corchetes son solo para comentar xd*/}
                        <div className="col-md-3 text-center-3 mb-md-0">
                            <img 
                            src={pfp}
                            alt={`Foto de ${name}`}
                            className="rounded-circle img-fluid border border-white border-3"
                            style={{maxWidth:'150px'}}
                            />
                        </div>
                        <div className="col-md-9">
                            <h1 className="display-4 fw-bold mb-2">
                                {name}
                            </h1>
                            <h3 className="h3 mb-3">
                                {titulo}
                            </h3>
                            <p className="mb-0">
                                {ubicacion}
                            </p>
                        </div>

                </div>
            </div>
        </header>
    )
}

export default Header;