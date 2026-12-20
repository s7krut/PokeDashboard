const cards = document.querySelectorAll('.card');
const pkmodal = document.getElementById('poke-modal');
const closeBtn = document.querySelectorAll(".close-btn");
const Search = document.getElementById("poke-search");
const pkinput = document.getElementById("poke-input");
const tpkmodal = document.getElementById('Tpoke-modal');
const svtm = document.getElementById("savetm");

const typeIcons = {
    normal:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/1.png" ,
    fire:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/2.png" ,
    water:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/3.png" ,
    electric:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/4.png" ,
    grass:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/5.png" ,
    ice:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/6.png" ,
    fighting:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/7.png" ,
    poison:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/8.png" ,
    ground:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/9.png" ,
    flying:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/10.png" ,
    psychic:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/11.png" ,
    bug:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/12.png" ,
    rock:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/13.png" ,
    ghost:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/14.png" ,
    dragon:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/15.png" ,
    dark:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/16.png" ,
    steel:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/17.png" ,
    fairy:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/18.png" ,
};

let activeIndex = null;
let UTeam = [null, null, null, null, null, null]

cards.forEach((card, index) => {
    card.addEventListener('click', () => {
        activeIndex = index; 
        pkmodal.showModal(); 
    });
});

closeBtn.forEach((btn) => {
    btn.addEventListener ('click', () => {
        btn.closest("dialog").close()
    });
});

let pkdata = [];
let ATypes = [];
let tmpkdata = null;

const pokemonData = (pname, types) => {
    tpkmodal.querySelector("#pk-name").textContent = pname.toUpperCase();
    const prvwsprite = document.getElementById("pk-sprite");
    prvwsprite.src = tmpkdata.sprites.front_default;
    tpkmodal.querySelector("#pk-type").textContent = types;
//    types.map(slot => )
// working on replacing with images as image urls for types were added in the beginning now
    
//    tpkmodal.querySelector("#pk-typeim").src = 
}

Search.addEventListener("click", async () => {
    const pkinputlc = pkinput.value.trim().toLowerCase();
    const url = `https://pokeapi.co/api/v2/pokemon/${pkinputlc}`;
    const pkresponse = await fetch(url)
    if (!pkresponse.ok) {
        alert("pokemon not found bluddy! Check spelling and stuff");
        return;
    }
    tmpkdata = await pkresponse.json();
    ATypes = tmpkdata.types.map(slot => slot.type);
    const Typenames = ATypes.map(slot => slot.name)
    pkmodal.close();
    tpkmodal.showModal();
    pokemonData(tmpkdata.name, Typenames);
});

svtm.addEventListener("click", async () => {
    if (!tmpkdata) return;
    const userinputs = [
        document.getElementById("m1i").value.trim().toLowerCase().replace(/\s+/g, "-"),
        document.getElementById("m2i").value.trim().toLowerCase().replace(/\s+/g, "-"),
        document.getElementById("m3i").value.trim().toLowerCase().replace(/\s+/g, "-"),
        document.getElementById("m4i").value.trim().toLowerCase().replace(/\s+/g, "-")
    ]

    const selectedmoves = userinputs.map(input => {
        if (input=== "") return null;
    const foundmoveslot = tmpkdata.moves.find(slot => slot.move.name ===input);
    if (!foundmoveslot) {
        alert(`"${input}" is not valid move for pkm!?!?!?!`);
        return null
    }
    console.log(foundmoveslot)
    return foundmoveslot.move
    });

    const rltpdata = await Promise.all(
        ATypes.map(async (type) => {
            const sresp = await fetch (type.url);
            const utpdata = await sresp.json();
            return utpdata;
            
        }));

    const movedata = await Promise.all(
        selectedmoves.map(async (move) => {
            if (move === null) return null;
            const response = await fetch (move.url);
            const mvdta = await response.json();
            console.log(mvdta);
            return mvdta;
        })

    )
    
    console.log (movedata)

    UTeam[activeIndex] = {
        pokemon: tmpkdata,
        moves: selectedmoves,
        movedata: movedata,
        typedata: rltpdata,
        pkweakness: updtmwaknss(rltpdata), 
    };
        
    console.log(UTeam)

    const targetCard = cards[activeIndex];
    const template = document.getElementById("pkm-tmpl")
    const clone = template.content.cloneNode(true);
    clone.querySelector(".pk-img").src = tmpkdata.sprites.front_default;
    clone.querySelector(".poke-name").textContent = tmpkdata.name.toUpperCase();
    tmpkdata.types.forEach ((typeInfo, index) => {
        const typeUrl = typeInfo.type.url;
        const typeId = typeUrl.split('/').filter(Boolean).pop();
        const iconElement = clone.querySelector(`#cttp${index +1}`)
        if (iconElement) {
            iconElement.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/champions/small/${typeId}.png`
        }
       })
    
    const Mslot = clone.querySelectorAll(".Mslot");
    Mslot.forEach ((slot, index) => {
        const move = selectedmoves[index];
        slot.textContent = move ? move.name: "-" ;
    });


    targetCard.innerHTML = "";
    targetCard.appendChild(clone);


    const weaktypes = tmwkpupd();
    const wknstmpl = document.getElementById("wknsdispl");
                const wknsclone = wknstmpl.content.cloneNode(true);
                const stypecont = wknsclone.querySelector("#stypecont");
                weaktypes.forEach ((name, index) => {
                    if (index < 4) {
                        const BDG = document.createElement("img")
                        BDG.className = "BDGh";
                        BDG.src = typeIcons[name];
                        stypecont.appendChild(BDG)
                    }
                })
                const tmweak = document.getElementById("tmweak")
                tmweak.replaceChildren(wknsclone)

})

function updtmwaknss(typedata) { 
    const typelist = ["normal", "fire", "water", "electric", "grass", "ice", "fighting", "poison", "ground", "flying", "psychic", "bug", "rock", "ghost", "dragon", "dark", "steel", "fairy"]
    const scores = {};
    for (const type of typelist) {
        scores[type] = 1;}

    typedata.forEach(item => {
        for (const entry of item.damage_relations?.double_damage_from ?? []){
            scores [entry.name] *= 2;}})

    typedata.forEach(item =>{
        for(const entry of item.damage_relations?.half_damage_from ?? []){
            scores [entry.name] *=0.5;}})
        
    typedata.forEach(item =>{
        for(const entry of item.damage_relations?.no_damage_from ?? []){
            scores [entry.name] *=0;}})    

    return scores;
}


function tmwkpupd() {
        const typelist = ["normal", "fire", "water", "electric", "grass", "ice", "fighting", "poison", "ground", "flying", "psychic", "bug", "rock", "ghost", "dragon", "dark", "steel", "fairy"];
        const wkCounts = {};
        for (const type of typelist) wkCounts[type] = 1;
        const imsCounts = {};
        for (const type of typelist) imsCounts[type] = 1;
        const netrlCounts = {};
        for (const type of typelist) netrlCounts[type] = 1;
    for (const memb of UTeam) {
        if (!memb) continue;
            for (const type of typelist) {
                if (memb.pkweakness[type] > 1) {
                    wkCounts[type] *= 2; }
                if (memb.pkweakness[type] < 1) {
                    imsCounts[type] *= 0;}
                if (memb.pkweakness[type] === 1) {
                    netrlCounts[type] *= 1;}
                   
                }     
                
    } 
    const Tcounst = {};       
                for(const type of typelist) {Tcounst[type] = netrlCounts[type] * imsCounts[type] * wkCounts[type]; 
                }
                const weaktypes = typelist.filter(type => Tcounst[type] > 1); 
                return weaktypes;

}


function tmoftpdmg () {

}