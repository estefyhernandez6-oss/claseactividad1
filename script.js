function calcular() {
    let input1 = document.getElementById("num1").value;
    let input2 = document.getElementById("num2").value;
    let operacion = document.getElementById("operacion").value;
    let txtResultado = document.getElementById("resultado");

    // Validar si los campos están vacíos
    if (input1 === "" || input2 === "" || operacion === "") {
        txtResultado.innerHTML = "⚠️ Complete ambos números y la operación.";
        return;
    }

    // Convertir y forzar a que sean enteros
    let n1 = parseInt(input1);
    let n2 = parseInt(input2);
    let resultado = 0;

    // Procesar la operación seleccionada
    switch (operacion) {
        case "+":
            resultado = n1 + n2;
            txtResultado.innerHTML = `✅ Resultado: <b>${n1} + ${n2} = ${resultado}</b>`;
            break;
        case "-":
            resultado = n1 - n2;
            txtResultado.innerHTML = `✅ Resultado: <b>${n1} - ${n2} = ${resultado}</b>`;
            break;
        case "*":
            resultado = n1 * n2;
            txtResultado.innerHTML = `✅ Resultado: <b>${n1} * ${n2} = ${resultado}</b>`;
            break;
        case "/":
            if (n2 === 0) {
                txtResultado.innerHTML = "❌ Error: No se puede dividir por cero.";
                return;
            }
            resultado = n1 / n2;
            // Evaluamos si da decimales para limitar a 2 decimales limpios
            let resTexto = Number.isInteger(resultado) ? resultado : resultado.toFixed(2);
            txtResultado.innerHTML = `✅ Resultado: <b>${n1} / ${n2} = ${resTexto}</b>`;
            break;
        default:
            txtResultado.innerHTML = "❌ Operación no válida.";
    }
}