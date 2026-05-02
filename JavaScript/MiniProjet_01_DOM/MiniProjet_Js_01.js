const profils =[
    {
        name: "Personne 01",
        profession: "Développeur Web",
        image: "Sources/personne_01.png",
        description:"Passionnate about creating beautiful web experiences with modern tech.",
        competences:["React", "Node.js","PostgreSQL"]
    }
    , {
        name: "Personne 02",
        profession: "Développeur FullStack",
        image: "Sources/personne_02.png",
        description:"Description de compétences et les atouts pour lé développement de la personne 02.",
        competences:["Python", "Django", "CSS", "HTML"]
    }
     , {
        name: "Personne 03",
        profession: "Développeur FullStack",
        image: "Sources/personne_03.png",
        description:"Description de compétences et les atouts pour lé développement de la personne 03.",
        competences:["C#", "Blazor", "DevExpress", "SQL"]
    }
];

const container = document.getElementsByClassName("content")[0];

profils.forEach(profil => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `<div class="card-logo">                  <img src="${profil.image}" alt="Developer Team Logo" width="100">
                </div>
                <div class="card-header">
                    <h2 class="card-name">${profil.name}</h2>
                    <p class="card-profession">${profil.profession}</p>
                </div>
                <div class="card-infos">
                    <p class="card-description">
                        ${profil.description}
                    </p>
                </div>
                <div class="card-footer">
                    ${profil.competences.map(competence => `<span class="competences">${competence}</span>`).join('')}
                </div>`;

            container.appendChild(card);

            });