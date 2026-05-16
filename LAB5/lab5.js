const canvas = document.getElementById("tela");
const ctx = canvas.getContext("2d");

function desenhar_quadrado(x, y, largura, altura, cor){
    ctx.fillStyle = cor;
    ctx.fillRect(x, y, largura, altura);
}

function desenhar_linha(x1, y1, x2, y2, cor, espessura){
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = espessura;
    ctx.strokeStyle = cor;
    ctx.stroke();
}

function desenhar_arco(x, y, raio, anguloInicial, anguloFinal, cor){
    ctx.beginPath();
    ctx.fillStyle = cor;
    ctx.arc(x, y, raio, anguloInicial, anguloFinal);
    ctx.fill();
}

function escrever(texto, x, y, cor, tamanho){
    ctx.fillStyle = cor;
    ctx.font = tamanho + "px Arial";
    ctx.fillText(texto, x, y);
}

// chao
desenhar_quadrado(0, 225, 300, 75, "gray");

// agua
desenhar_quadrado(0, 225, 40, 75, "#4a86e8");
desenhar_quadrado(40, 260, 75, 75, "#4a86e8");
desenhar_arco(0, 225, 40, Math.PI, Math.PI * 2, "#4a86e8");
desenhar_arco(110, 300, 40, Math.PI, Math.PI * 2, "#4a86e8");

//sol
desenhar_arco(225, 70, 35, 0, Math.PI * 2, "yellow");

// casa
desenhar_quadrado(115, 150, 70, 75, "saddlebrown");

// porta
desenhar_quadrado(140, 185, 20, 40, "#6b3f16");

// janela
desenhar_quadrado(120, 165, 20, 20, "#5bc0ff");
desenhar_quadrado(160, 165, 20, 20, "#5bc0ff");

// telhado
ctx.beginPath();
ctx.moveTo(115, 150);
ctx.lineTo(150, 115);
ctx.lineTo(185, 150);
ctx.fillStyle = "#f26b4f";
ctx.fill();

// arvore esquerda
desenhar_quadrado(40, 190, 15, 35, "saddlebrown");
desenhar_arco(47, 170, 25, 0, Math.PI * 2, "forestgreen");

// arvore direita
desenhar_quadrado(262, 225, 15, 35, "saddlebrown");
desenhar_arco(270, 210, 25, 0, Math.PI * 2, "forestgreen");

// texto
escrever("Canvas", 110, 25, "black", 18);