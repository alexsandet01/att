alert("Bem-vindo à Empresa Technology 🐉");

function mostrarProduto() {
    let produto = document.getElementById("produto").value;

    document.getElementById("nome").innerText = produto;

    switch (produto) {

        case "Samsung Galaxy S24":
            document.getElementById("imagem").src = "./ImagensTecnologias/S24.jpg";
            document.getElementById("descricao").innerText = "Smartphone potente com câmera avançada e tela AMOLED.";
            break;

        case "iPhone 15":
            document.getElementById("imagem").src = "./ImagensTecnologias/Iphone 15.webp";
            document.getElementById("descricao").innerText = "iPhone moderno com chip rápido e ótima câmera.";
            break;

        case "PlayStation 5":
            document.getElementById("imagem").src = "./ImagensTecnologias/PS5.jpg";
            document.getElementById("descricao").innerText = "Console de última geração com gráficos incríveis.";
            break;

        case "Xbox Series X":
            document.getElementById("imagem").src = "./ImagensTecnologias/Xbox Series X.webp";
            document.getElementById("descricao").innerText = "Console poderoso da Microsoft com alta performance.";
            break;

        case "MacBook Air M2":
            document.getElementById("imagem").src = "./ImagensTecnologias/Macbook Air M2.jpg";
            document.getElementById("descricao").innerText = "Notebook leve e rápido ideal para estudos e trabalho.";
            break;

        case "Dell XPS 13":
            document.getElementById("imagem").src = "./ImagensTecnologias/Dell XPS 13.jpg";
            document.getElementById("descricao").innerText = "Notebook premium com design elegante e desempenho forte.";
            break;

        case "Apple Watch Series 9":
            document.getElementById("imagem").src = "./ImagensTecnologias/Apple Watch Series 9.webp";
            document.getElementById("descricao").innerText = "Relógio inteligente com monitoramento de saúde.";
            break;

        case "AirPods Pro 2":
            document.getElementById("imagem").src = "./ImagensTecnologias/AirPods Pro 2.jpg";
            document.getElementById("descricao").innerText = "Fones sem fio com cancelamento de ruído.";
            break;

        default:
            document.getElementById("imagem").src = "./ImagensTecnologias/ProdutoNaoEncontrado.jpg";
            document.getElementById("descricao").innerText = alert("Produto não encontrado. Por favor, selecione um produto válido.");
    }
}

function limparProduto() {
    document.getElementById("produto").value = "";
    document.getElementById("imagem").src = "";
    document.getElementById("nome").innerText = "";
    document.getElementById("descricao").innerText = "";
}