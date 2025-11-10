const select = document.getElementById('filtro');
const nome = localStorage.getItem('nomeusuario');
const saudacao = document.getElementById('saudacao');

class Livro {
        constructor(titulo, autor, descricao, ano, genero, linkPdf) {
            this.titulo = titulo;
            this.autor = autor;
            this.descricao = descricao;
            this.ano = ano;
            this.genero = genero;
            this.linkPdf = linkPdf;
        }
    }

    const Livros = [

            new Livro(
                "A Sintonia Perfeita",
                "Deus",
                "Uma cantada desastrosa no Instagram. Um nerd que finalmente teve coragem. Uma garota que respondeu rindo. Natan e Alícia descobrem que o amor de verdade não precisa de roteiro - basta ser genuíno, mesmo que isso signifique mandar a pior cantada da história das redes sociais. Entre códigos e palavras, risadas e bobagens, eles provam que as melhores histórias de amor começam quando você é simplesmente você mesmo. 'Slk gata, você não é bobbie mas tá mó goods' - a mensagem que mudou tudo.",
                2025,
                "Romance",
                "Livros/ASintoniaperfeita.pdf"
            ),

            new Livro(
            "O Caminho da Luz: A Jornada de Samuel",
            "ChatGPT",
            "Samuel, um jovem marcado por perdas e dúvidas, inicia uma jornada em busca de propósito. No caminho, encontra desafios, apoio e aprendizados que o levam a enxergar a vida pela fé. Uma narrativa emocionante sobre coragem, esperança e transformação, mostrando que a luz de Deus nunca se apaga.",
            2025,
            "Religiosos",
            "Livros/O_Caminho_da_Luz.pdf"
            ),

            new Livro(
                "Sangue das Cinzas: O Despertar do Híbrido",
                "Claude AI",
                "Kael descobre ser o primeiro híbrido em mil anos, capaz de controlar fogo e cinzas. Perseguido por um rei tirano e cobiçado por demônios, ele deve dominar seus poderes antes que eles o consumam e decidir o destino de um reino à beira do colapso.,",
                2025,
                "Fantasia",
                "Livros/Sangue_das_Cinzas_-_O_Despertar_do_Hibrido.pdf"
            ),

            new Livro(
                "O Mapa das Terras Esquecidas",
                "Claude AI",
                "Maya Thornwood rouba um mapa de um marinheiro moribundo e descobre a localização de Eldara, a lendária cidade perdida. Em uma corrida mortal contra piratas, aristocratas implacáveis e as traições de sua própria tripulação, ela deve atravessar as perigosas Águas Inexploradas e enfrentar tempestades impossíveis para alcançar um tesouro que pode mudar o mundo — ou destruí-lo.",
                2025,
                "Aventura",
                "Livros/O_Mapa_das_Terras_Esquecidas.pdf"
            ),

            new Livro(
                "Entre Marés - Um Romance",
                "Claude AI",
                "Helena Mendes retorna ao vilarejo litorâneo de São Vicente do Mar para recomeçar após perder tudo em São Paulo. Lá, ela reencontra sua paixão pela pintura e se apaixona por Miguel, um pescador atormentado por traumas que o impedem de deixar o vilarejo. Quando Helena recebe a oportunidade de expor em uma prestigiada galeria em São Paulo, ambos precisam decidir se o amor é forte o suficiente para superar a distância e seus demônios internos, ou se devem encontrar uma nova forma de construir um futuro juntos.",
                2025,
                "Romance",
                "Livros/Entre_Mares-Um_Romance.pdf"
            ),

            new Livro(
                "Fragmentos do Cotidiano",
                "Claude AI",
                "'Fragmentos do Cotidiano' é uma coletânea de 13 poemas que encontram beleza e profundidade nos momentos simples da vida - do café da manhã à insônia, da chuva na cidade ao pôr do sol no morro, transformando o ordinário em extraordinário através da palavra poética.",
                2025,
                "Poesia",
                "Livros/Fragmentos-do-Cotidiano.pdf"
            ),

            new Livro(
                "Sombras de Eltarion",
                "ChatGPT",
                "Em um futuro distante, o sol de Eltarion foi apagado por um traidor que desejava controlar a própria luz. Kael, o último Guardião, parte em uma jornada através de ruínas e desolação para reacender o último farol e restaurar a esperança perdida — enfrentando sombras antigas, máquinas corrompidas e o peso de seu próprio passado.",
                2025,
                "Aventura",
                "Livros/Sombras-de-Eltarion.pdf"
            ),

            new Livro(
                "O Último Tecelão de Sombras",
                "Claude AI",
                "Em um futuro devastado, o sol de Eltarion foi apagado e a humanidade vive entre ruínas e cinzas. Kael, o último Guardião da Luz, embarca em uma jornada para reacender o último farol e enfrentar o traidor que mergulhou o mundo na escuridão. Ao lado de Lyra, uma guerreira metade humana, metade máquina, ele descobrirá que a luz e a sombra não são inimigas — mas partes de um mesmo destino.",
                2025,
                "Fantasia",
                "Livros/O-Ultimo-Tecelao-de-Sombras.pdf"
            ),
        ]
function filtroinput() {
    const texto = document.getElementById('search').value.toLowerCase();
    const filtrados = Livros.filter(Livro =>
        Livro.titulo.toLowerCase().includes(texto)
    );
    render(filtrados);

    livros.innerHTML = "";
    filtrados.forEach(Livro => {
        livros.innerHTML += `<li>${Livro.titulo}`
    })
}

function filtroCategoria() {
    const categoria = document.getElementById('filtro').value;

    const filtrados = categoria
        ? Livros.filter(livro => livro.genero === categoria)
        : Livros;

    render(filtrados);
}

document.getElementById('search').addEventListener('input', filtroinput);
document.getElementById('filtro').addEventListener('change', filtroCategoria);
    function render(list){
        const container = document.getElementById("livro-container");
            container.innerHTML = "";
            list.forEach(livro => {
                const card = document.createElement("div");
                card.classList.add("card");
                card.style.margin = "0 10px"; 
                card.style.flex = "0 0 auto";  
                card.innerHTML = `
                    <h3>${livro.titulo}</h3>
                    <p><strong>Autor:</strong> ${livro.autor}</p>
                    <p><strong>Ano:</strong> ${livro.ano}</p>
                    <p><strong>Gênero:</strong> ${livro.genero}</p>
                    <p>${livro.descricao}</p>
                    <a href="${livro.linkPdf}" target="_blank" class="ler-agora">Ler Agora</a>
                `;
                const lerAgora = card.querySelector(".ler-agora");
                lerAgora.addEventListener("click", () => {
                    aumentarpontuacao();
                });
                container.appendChild(card);
            });
    }
    function aumentarpontuacao(){
        let pontos = parseInt(localStorage.getItem("LivrosLidos")) || 0;
        pontos++;
        localStorage.setItem("LivrosLidos", pontos);

        console.log(`Livros Lidos: ${pontos}`);
        atualizarpontuacao(pontos);
        atualizarnivel(pontos);
    }

    function atualizarpontuacao(pontos){
        const placar = document.getElementById("pontuacao");
        if (placar) placar.textContent = `Livros Lidos: ${pontos}`;
    }

    window.addEventListener("load", () => {
        const pontossalvos = localStorage.getItem("LivrosLidos") || 0;
        atualizarpontuacao(pontossalvos);
        atualizarnivel(pontos);
    });

    function atualizarnivel(pontos){
        const nivel = document.getElementById("nivel");
        let titulo = "";

        if(pontos == 0){
            titulo = "Novato";
        }else if (pontos < 3){
            titulo = "Leitor Iniciante 🥉";
        }else if(pontos < 6){
            titulo = "Explorador Literário 🥈";
        }else if(pontos < 10){
            titulo = "Mestre das Páginas 🏅";
        }else{
            titulo = "Lenda Literária 🏆";
        }

        nivel.textContent = titulo;
    }

    render(Livros);
