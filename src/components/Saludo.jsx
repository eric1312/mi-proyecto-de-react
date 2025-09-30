import React from 'react';
import PropTypes from 'prop-types';

const Saludo = ({ nombre }) => {
    return <h1>¡Hola, {nombre}! Bienvenido a nuestra aplicación.</h1>;
};

Saludo.propTypes = {
    nombre: PropTypes.string.isRequired,
};

export default Saludo;