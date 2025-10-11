import About from "../components/About";
import {render, screen} from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Componente About - Pruebas Front', ()=>{
    //Prueba 1: Renderizado sin erorres
    test('Test 1: Componente renderiza sin errores',()=>{
        render(<About />)
    });

    //Prueba 2: Muestra Titulo OK
    test('Test 2: Muestra titulo "Acerca de mí" sin erorres',()=>{
        render(<About />); //Primero debe renderizarse el abaut
        const titulo = screen.getByText(/Acerca de mi/i); //con la i, ignora mayusculas. La formula busca el Acerca de mi, en la pantalla render.
        expect(titulo).toBeInTheDocument();
    });

    //Prueba 3: Estructura Card Correcta
    test('Test 3: La estructura de la tarjeta está bien', ()=>{
        const {container} = render(<About/>); //se guarda el renderizado en una constante lol, para recorrer el renderizado con querys
        const card = container.querySelector('.card'); //busca el componente card y lo guarda en constante card
        expect(card).toBeInTheDocument();
        expect(card).toHaveClass('shadow-sm'); //debe ser de la clase:
    });
});