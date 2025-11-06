import React from 'react';



const Button = ({type = 'button', onclick, children, bg, color}) => {
    return (
        <button type={type}
        onClick={onclick}
        style={{ backgroundColor: bg,
             color: color,
            border: '1px solid black',
            borderRadius: '5px'
        }}
        >
            {children}
        </button>
    );

}

export default Button;
