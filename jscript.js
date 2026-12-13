let curriculum=[

    {
        date: "août 2026 - septembre 2026",
        role: "hôtesse d’accueil",
        agence: "Société générale",
        lieu: "Paris 15e",
        texte: "En tant qu’hôtesse d’accueil, j’ai offert une expérience client personnalisée, veillé à la prise de rendez-vous et à l’exécution des KYC."
    },
    {
        date: "juin 2026 - août 2026",
        role: "hôtesse d’accueil",
        agence: "Mon hôtesse bien aimée",
        lieu: "Paris 8e",
        texte: "Je m’occupais de la gestion du vestiaire, de l’accueil des clients, de l’émargement, de la prise de rendez-vous et de leur orientation."
    },
    {
        date: "octobre 2024 - juillet 2026",
        role: "équipière polyvalente",
        agence: "Quick",
        lieu: "Dammarie-les-Lys",
        texte: "J’étais chargée de la gestion de la caisse et du service client, tout en respectant rigoureusement les normes d’hygiène et les différents protocoles."
    },
    {
        date: "mai 2024 - août 2024",
        role: "volontaire service civique",
        agence: "France Travail",
        lieu: "Belfort",
        texte: "J’ai accueilli les usagers, mis en place une solution d’envoi de données pour l’impression et facilité la communication entre conseillers et usagers anglophones grâce à la traduction."
    },
    {
        date: "juin 2023 - novembre 2023",
        role: "entrepreneuse",
        agence: "Bead Up",
        lieu: "Cameroun",
        texte: "Je supervisais l’ensemble du processus de vente de bijoux faits main, de la gestion client à la livraison, en assurant la coordination logistique et financière."
    },
    {
        date: "juin 2022 - juillet 2023",
        role: "hôtesse d’accueil",
        agence: "Good",
        lieu: "Cameroun",
        texte: "J’ai accompagné chaque visiteur dans son parcours d’achat, du choix du produit jusqu’à l’achat, grâce à une écoute active et des conseils personnalisés."
    }
];

let projet =[
    {   nom:"projects_image/after.png",
        titre:"modélisation 3D",
        desc:"à l'aide du logiciel Blender pour la modélisation, et Krita pour les textures, j'ai réalisé une petite pièce",
    },
    {   nom:"projects_image/elec.jpg",
        titre:"Du morse en LED",
        desc:"J'ai fait clignoter une LED, à l'aide d'un circuit simple, pour former un mot en morse, en fonction de la saisie de l'utilisateur",
    },
    {   nom:"projects_image/post2.jpg",
        titre:"Crewup : le sport pour tous les étudiants",
        desc:" J'ai crée un prototype d'application web pour faciliter les activités sportives interétablissements, et mettre en contact les étudiants qui souhaite participer à des rencontres sportives étudiantes, proches de chez eux",
    }
];


function fillcv() {
const experience =document.querySelector("#cv");
    curriculum.forEach((e)=>{
        const xp= document.createElement("div");
        xp.className="exp";
        const nomexp= document.createElement("h3");
        nomexp.textContent=e.role;
        const ag= document.createElement("h3");
        ag.textContent=e.agence;
        const dt= document.createElement("h3");
        dt.textContent=e.date;
        const lieuu= document.createElement("h3");
        lieuu.textContent=e.lieu;
        const did= document.createElement("p");
        did.textContent=e.texte;
        xp.append(nomexp,ag,dt,lieuu,did);
    experience.appendChild(xp);
});
};

function fillprojet(){
const pjt = document.querySelector("#projets");
projet.forEach((e)=>{
    const divv= document.createElement("div");
    divv.className="imagerie";
    const img= document.createElement("img");
    img.src = e.nom;
    const div2= document.createElement("div");
    div2.className="text";
    const ti =document.createElement("p");
    ti.textContent=e.titre;
    const exp= document.createElement("p");
    exp.textContent=e.desc;
    div2.append(ti,exp)
    divv.append(img,div2);
pjt.appendChild(divv);
});

};


fillcv();
fillprojet();