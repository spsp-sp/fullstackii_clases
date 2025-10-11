import React from "react";



function Education(){



  const miEducacion = [

        {

      //Educacion Basica 

      basica: "San Cristobal de las Casas"



    },

    {

      media: "Liceo Manuel Barros Borgoño"

    },

    {

      superior: "DuocUC"

    }



  ];//fin lista de educacion



  return(

    <section className='mb-5'>

      <div className="card shador-sm">

        <div className='card-header bg-white'>

          <h2 className='h4 mb-0 text-primary'>

            Formación Académica

          </h2>

        </div>

        <div className='card-body'>

          

          {

            //Bloque Educación Básica

          }

          <div className='mb-3'>

            <h3>{miEducacion[0].basica}</h3>

            <h4 className='text-muted'>Enseñanza Básica</h4>

          </div>



          {

            //Bloque Enseñanza Media

          }

          <div className='mb-3'>

            <h3>{miEducacion[1].media}</h3>

            <h4 className='text-muted'>Enseñanza Media</h4>

          </div>



          {

            //Bloque Educación Superior

          }

          <div className='mb-3'>

            <h3>{miEducacion[2].superior}</h3>

            <h4 className='text-muted'>Educación Superior</h4>

          </div>



        </div>

      </div>

    </section>





  )



}//fin educacion



//no olvidar el export

export default Education;