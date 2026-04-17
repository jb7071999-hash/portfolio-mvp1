const projetos = [
  {
    titulo: "Brito Delivery",
    descricao: "Aplicativo de delivery com sistema de login e cadastro",
    link: "#"
  },
  {
    titulo: "Landing Page Moderna",
    descricao: "Site responsivo com foco em conversão",
    link: "#"
  }
];

const container = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const div = document.createElement("div");
  div.classList.add("card");

  div.innerHTML = `
    <h3>${projeto.titulo}</h3>
    <p>${projeto.descricao}</p>
    <a href="${projeto.link}" target="_blank">Ver projeto →</a>
  `;

  container.appendChild(div);
});
