
function calculaMedia() {
   
    const arquitetura = parseFloat(document.getElementById("arquitetura").value);
    const ingles = parseFloat(document.getElementById("ingles").value);
    const IA = parseFloat(document.getElementById("IA").value);
    const So = parseFloat(document.getElementById("Sistemas").value);
    const logica = parseFloat(document.getElementById("Logica").value);
    const matematica = parseFloat(document.getElementById("Matematica").value);
    const introTI = parseFloat(document.getElementById("introTI").value);
  

    const soma = (arquitetura * 20 )+ (ingles * 40) + ( IA * 40 ) + ( So * 60) + (logica * 60) + (matematica * 40) + (introTI * 60) ;

    const mediaCalculada = soma / 320;

    
    document.getElementById("resultado").innerHTML = "Sua média é: " + mediaCalculada.toFixed(2);
}


