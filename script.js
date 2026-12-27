const cards = document.querySelectorAll('.card');
const pkmodal = document.getElementById('poke-modal');
const closeBtn = document.querySelectorAll(".close-btn");
const Search = document.getElementById("poke-search");
const pkinput = document.getElementById("poke-input");
const tpkmodal = document.getElementById('Tpoke-modal');
const svtm = document.getElementById("savetm");
const clear = document.getElementById("clear")



const typeIcons = {
    normal:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/1.png" ,
    fighting:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/2.png" ,
    flying:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/3.png" ,
    poison:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/4.png" ,
    ground:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/5.png" ,
    rock:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/6.png" ,
    bug:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/7.png" ,
    ghost:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/8.png" ,
    steel:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/9.png" ,
    fire:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/10.png" ,
    water:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/11.png" ,
    grass:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/12.png" ,
    electric:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/13.png" ,
    psychic:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/14.png" ,
    ice:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/15.png" ,
    dragon:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/16.png" ,
    dark:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/17.png" ,
    fairy:"https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/18.png" ,
};

let activeIndex = null;
let UTeam = [null, null, null, null, null, null]

const BIGdata = localStorage.getItem("MUTeam")
if (BIGdata) {
    UTeam = JSON.parse(BIGdata)
    UTeam.forEach ((data, slot ) => {
    if (data ===null) return;
        const activeIndex = slot;
    const tmpkdata = data.pokemon;
    const selectedmoves = data.moves;
    
    helper(activeIndex, tmpkdata, selectedmoves)
    rx99 ()
})
}




cards.forEach((card, index) => {
    card.addEventListener('click', () => {
        activeIndex = index; 
        pkmodal.showModal(); 
        document.querySelectorAll("input").forEach ((input) => {
        input.value = "";
    })
    });
});



clear.addEventListener("click", () => {
    const targetCard = cards[activeIndex];
    UTeam[activeIndex] = null;
    localStorage.setItem("MUTeam", JSON.stringify(UTeam));
    rx99 ();
    console.log(UTeam);
    const plus = document.getElementById("pluss")
    const cloneplus = plus.content.cloneNode(true)
    targetCard.replaceChildren(cloneplus);
    pkmodal.close();
})

    console.log(UTeam)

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
    const typediv = document.getElementById("blingnaruto")
    typediv.replaceChildren("")
    Typenames.forEach((type) => {
        const bigbluddehicon = document.createElement("img")
        bigbluddehicon.className = "brudaricon"
        bigbluddehicon.src = typeIcons[type]
        typediv.appendChild(bigbluddehicon)
    })
    console.log(Typenames)
    pkmodal.close();
    tpkmodal.showModal();
    pokemonData(tmpkdata.name, Typenames);
});

pkinput.addEventListener("keydown", (event) => {
    if (event.key ==="Enter") {
        Search.click()
    }
})

svtm.addEventListener("click", async () => {
    if (!tmpkdata) return;
    const userinputs = [
        document.getElementById("m1i").value.trim().toLowerCase().replace(/\s+/g, "-"),
        document.getElementById("m2i").value.trim().toLowerCase().replace(/\s+/g, "-"),
        document.getElementById("m3i").value.trim().toLowerCase().replace(/\s+/g, "-"),
        document.getElementById("m4i").value.trim().toLowerCase().replace(/\s+/g, "-")
    ]
    let AError = false;
    const selectedmoves = userinputs.map(input => {
        if (input=== "") return null;
        const foundmoveslot = tmpkdata.moves.find(slot => slot.move.name ===input);
    if (!foundmoveslot) {
        alert(`"${input}" is not valid move for pkm!?!?!?!`);
        AError = true;
        return null
    }

    return foundmoveslot.move
    });
    if (AError === true) {return;}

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
            return mvdta;
        })

    )
    
    const pmovesdata = movedata.filter(move => move !== null && move.damage_class.name !== "status");

    const spmovesdata = await Promise.all(
        pmovesdata.map(async (move) => {
            const response = await fetch (move.type.url);
            const data = await response.json();
            return data;
        })
    )

    
    UTeam[activeIndex] = {
        pokemon: tmpkdata,
        moves: selectedmoves,
        movedata: movedata,
        typedata: rltpdata,
        pkweakness: updtmwaknss(rltpdata), 
        atkmovetype: spmovesdata,
        atkmovetypeoffsmth: atktmtpdmg (spmovesdata),
    };
        
    console.log(UTeam)
    localStorage.setItem("MUTeam", JSON.stringify(UTeam))

    helper(activeIndex, tmpkdata, selectedmoves)
    rx99 ()
    tpkmodal.close()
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
                    wkCounts[type] *= memb.pkweakness[type]; }
                if (memb.pkweakness[type] < 1) {
                    imsCounts[type] *= 0;}
                if (memb.pkweakness[type] === 1) {
                    netrlCounts[type] *= 1;}
                   
                }     
                
    } 
    const Tcounst = {};       
                for(const type of typelist) {Tcounst[type] = netrlCounts[type] * imsCounts[type] * wkCounts[type]; 
                }
                const weaktypes = typelist
                .filter(type => Tcounst[type] > 1)
                .map(type => ({name: type, mult: Tcounst[type]
                }));
                console.log(weaktypes)
                
                return weaktypes;
                

}


function atktmtpdmg (smth) {
    const typelist = ["normal", "fire", "water", "electric", "grass", "ice", "fighting", "poison", "ground", "flying", "psychic", "bug", "rock", "ghost", "dragon", "dark", "steel", "fairy"];
    const scores = {};
    for (const type of typelist) {scores[type] = 0;};
    
    smth.forEach(thing => {
        for (const entry of thing.damage_relations?.double_damage_to ?? []){
            scores[entry.name] += 1;}
    })
    return scores;
}

function thingthing() {
    const typelist = ["normal", "fire", "water", "electric", "grass", "ice", "fighting", "poison", "ground", "flying", "psychic", "bug", "rock", "ghost", "dragon", "dark", "steel", "fairy"];
    const scores = {};
    for (const type of typelist) {scores[type] = 0;};
    UTeam.forEach((kj) => {
        if (!kj) return;
        for (const type of typelist) {scores[type] += kj.atkmovetypeoffsmth[type] ;};
        
    }

)
    const blind = typelist

    .map(type =>({name: type, mults: scores[type] 
    }))
    .sort((a,b) => a.mults - b.mults)
    console.log(blind)
    return blind;
}


const scsearch = document.getElementById("srchpkm")

let RSHli = [];
let Mindex = null;


const inpuit = document.getElementById("oppsofpkm")

scsearch.addEventListener ("click", async () => {
    
    const pkinpuit = inpuit.value.trim().toLowerCase();
    const url = `https://pokeapi.co/api/v2/pokemon/${pkinpuit}`;
    const pkresponse = await fetch(url)
        if (!pkresponse.ok) {
        alert("pokemon not found bluddeh! Check spelling and stuff");
        return;
    }
    const bludata = await pkresponse.json()
    
    
    const Thetypes = bludata.types.map(slot => slot.type);
    console.log(bludata)
    const typenameopps = Thetypes.map(type => type.name)
    
    console.log(bludata.name)

    const moredata = await Promise.all(
    Thetypes.map(async (type) => {
        const sresp = await fetch (type.url);
        const utopeidata = await sresp.json();
        return utopeidata;
    }));
    const mults = updtmwaknss(moredata)
 
    thyliveapple (bludata, typenameopps, mults)

    RSHli = RSHli.filter((entry) => entry.poke.name !== bludata.name); 
    RSHli.unshift({ poke:bludata, types:typenameopps, mults:mults});
    
    
    console.log(RSHli)



    const srchdiv = document.getElementById("rcntlysrchli")
    srchdiv.replaceChildren();
    RSHli.forEach((value, number) => {
        const wrap = document.createElement("div")
        wrap.className = "wrap";
        const blud = document.createElement("span")
        blud.className = "blud"
        blud.textContent = value.poke.name.toUpperCase();
        const blinge = document.createElement("img");
        blinge.className = "blingepic";
        blinge.src = value.poke.sprites.front_default;
        wrap.appendChild(blud)
        wrap.appendChild(blinge)
        wrap.addEventListener("click", () => {
            thyliveapple(value.poke, value.types, value.mults)
        })
        srchdiv.appendChild(wrap)
    })


    const clr = document.getElementById("clrli")
    clr.addEventListener("click", () => {
        srchdiv.replaceChildren("");
        RSHli = [];
    })
})
inpuit.addEventListener("keydown", (event) => {
    if (event.key ==="Enter") {
        scsearch.click()
    }
})

function helper (slot, obj, moves) {
    const targetCard = cards[slot];
    const template = document.getElementById("pkm-tmpl")
    const clone = template.content.cloneNode(true);
    clone.querySelector(".pk-img").src = obj.sprites.front_default;
    clone.querySelector(".poke-name").textContent = obj.name.toUpperCase();
    obj.types.forEach ((typeInfo, index) => {
        const typeUrl = typeInfo.type.url;
        const typeId = typeUrl.split('/').filter(Boolean).pop();
        const iconElement = clone.querySelector(`.cttp${index +1}`)
        if (iconElement) {
            iconElement.src = `https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/types/generation-ix/champions/small/${typeId}.png`
        }
       })
    
    const Mslot = clone.querySelectorAll(".Mslot");
    Mslot.forEach ((slot, index) => {
        const move = moves[index];
        slot.textContent = move ? move.name.replaceAll("-", " "): "-" ;
    });


    targetCard.replaceChildren("");
    targetCard.appendChild(clone);
}


function thyliveapple(poke, types, mults) {
    console.log(mults)
    
    const lowdmg = Object.keys(mults).filter(thing => mults[thing] === 0);
    const higdmg = Object.keys(mults).filter(thing => mults[thing] === 2);
    const masdmg = Object.keys(mults).filter(thing => mults[thing] === 4);



    const crdtmpl = document.querySelector(".maincrd")
    const rollclone = crdtmpl.content.cloneNode(true);
    const altalt = rollclone.querySelector(".altalt")
    const clolowroll = rollclone.querySelector(".lwroll")
    const clohigroll = rollclone.querySelector(".higroll")
    const clomasroll = rollclone.querySelector(".masroll")

    if (lowdmg.length === 0) {
        clolowroll.parentElement.classList.add("ishidden")
    }

    if (higdmg.length === 0) {
        altalt.classList.add("ishidden")
    }

    if (masdmg.length === 0) {
        clomasroll.parentElement.classList.add("ishidden")
    }

    lowdmg.forEach ((name, index) => {  
        const ico1 = document.createElement("img")
        ico1.className = "lwdmg";
        ico1.src = typeIcons[name];
        clolowroll.appendChild(ico1)
        })

    higdmg.forEach ((name, index) => {  
        const ico3 = document.createElement("img")
        ico3.className = "himg";
        ico3.src = typeIcons[name];
        clohigroll.appendChild(ico3)
    })

    masdmg.forEach ((name, index) => {  
        const ico4 = document.createElement("img")
        ico4.className = "mamg";
        ico4.src = typeIcons[name];
        clomasroll.appendChild(ico4)
    })

    const oopsicoimg = rollclone.querySelector(".oopsicoimg")
    types.forEach(bling => {
    const oopsico = document.createElement("img");
    oopsico.className = "imagbruh";
    oopsico.src = typeIcons[bling];
    oopsicoimg.appendChild(oopsico);
    })



    rollclone.querySelector(".spritekj").src = poke.sprites.front_default;
    rollclone.querySelector(".bluddehnameh").textContent = poke.name.toUpperCase()

    const pkmwknsss = document.querySelector("#Mpkmopposecrd")
    pkmwknsss.replaceChildren(rollclone)
}

function icotype(name, mult) {
    const wrapper = document.createElement("div");
    wrapper.className = "styling";
    const img = document.createElement("img");
    img.className = "cartridge";
    img.src = typeIcons[name]
    const text = document.createElement("span");
    text.className ="bigboi"
    text.textContent = name.toUpperCase() + ` ${mult}x`;
    wrapper.append(img, text);
    return wrapper;
}


function rx99 (breh) {
    const weaktypes = tmwkpupd();
    console.log(weaktypes)
    const wknstmpl = document.querySelector(".wknsdispl");
                const wknsclone = wknstmpl.content.cloneNode(true);
                const stypecont = wknsclone.querySelector(".stypecont");
                const Rbox = wknsclone.querySelector(".realbox")
                weaktypes.forEach ((name, index) => {
                    if (index < 3) {
                        const BDG = document.createElement("img")
                        BDG.className = "BDGh";
                        BDG.src = typeIcons[name.name];
                        stypecont.appendChild(BDG)
                    }
                    Rbox.appendChild(icotype(name.name, name.mult))
                    
                })
                
    
    const dropdownbtn = wknsclone.querySelector(".dropdown")
    dropdownbtn.addEventListener ("click", () => {
        stypecont.classList.toggle("ishidden")
        Rbox.classList.toggle("issmol")
        dropdownbtn.classList.toggle("open")
    })
    
    const tmweak = document.querySelector(".tmweak")
    tmweak.replaceChildren(wknsclone)

    const smthsmth = thingthing();
    console.log(smthsmth)
    
    const offtmpl = document.querySelector(".offdispl");
    const offclone = offtmpl.content.cloneNode(true);
    const offcont = offclone.querySelector(".imgcont");
    const Sbox = offclone.querySelector(".realbox")
    smthsmth.forEach ((name, entry) => {
        if (entry < 3) {
            const imbdg = document.createElement("img");
            imbdg.className = "IMh";
            imbdg.src= typeIcons[name.name];
            offcont.appendChild(imbdg) 
        }
        Sbox.appendChild(icotype(name.name, name.mults))
    })
    
    const Sdropdown = offclone.querySelector(".dropdown")
    Sdropdown.addEventListener ("click", () => {
        offcont.classList.toggle("ishidden")
        Sbox.classList.toggle("issmol")
        Sdropdown.classList.toggle("open")
    })
    
    const tmoffweak = document.querySelector(".tmoffweak")
    tmoffweak.replaceChildren(offclone)
}