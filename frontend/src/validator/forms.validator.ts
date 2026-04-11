export const FilterValidator = {
    regex: /^[a-zA-Z0-9\s]+$/,
    message: "Solo se permiten letras y números"
}

export const RequiredValidator = 'Este campo es requerido';

export const NumbersValidator = {
    regex: /^[0-9]+$/,
    message: 'Solo se permiten números en este campo'
}

export const FullnameValidator = {
    regex: /^[A-Za-z\sñÑ]+$/u,
    message: 'Solo se permiten caracteres válidos en este campo'
}
