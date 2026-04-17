const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

let huellaEsValida = false;
let accesoConcedido = false;

Given('que el estudiante tiene su huella registrada en el sistema institucional', function () {
    // Simulación: El sistema encuentra la huella en la base de datos
    huellaEsValida = true; 
});

When('el sistema detecta la huella en el escáner de la entrada', function () {
    // Si la huella es válida, el sistema procesa el ingreso
    if (huellaEsValida) {
        accesoConcedido = true;
    }
});

Then('el sistema debe permitir el acceso y abrir la puerta de la biblioteca', function () {
    // Verificación final de la prueba
    assert.strictEqual(accesoConcedido, true);
});