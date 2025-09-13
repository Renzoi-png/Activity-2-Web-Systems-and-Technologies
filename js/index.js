
const classData = {
  warrior: { name: "Warrior", description: "A nimble fighter who excels in dexterity and agility. Warriors are trained in the art of dual blades, striking with speed and precision. They thrive in battlefields where movement is key, and their swift attacks overwhelm slower enemies.", stats: { Vigor: 11, Mind: 12, Endurance: 11, Strength: 10, Dexterity: 16, Intelligence: 10, Faith: 8, Arcane: 9 }, items: ["Dual Scimitars", "Target Shield"] },
  vagabond: { name: "Vagabond", description: "A wandering knight clad in heavy armor, resilient and unyielding. The Vagabond’s endurance and vitality allow them to withstand brutal encounters, carrying both sword and shield into the fray. They embody the spirit of a battle-hardened survivor.", stats: { Vigor: 15, Mind: 10, Endurance: 11, Strength: 14, Dexterity: 13, Intelligence: 9, Faith: 9, Arcane: 7 }, items: ["Longsword", "Halberd", "Shield"] },
  hero: { name: "Hero", description: "A fearless champion from a tribe in the badlands. The Hero is unmatched in raw strength, capable of shattering defenses and crushing enemies with brutal power. They rely on overwhelming offense and their indomitable spirit in combat.", stats: { Vigor: 14, Mind: 9, Endurance: 12, Strength: 16, Dexterity: 9, Intelligence: 7, Faith: 8, Arcane: 11 }, items: ["Battle Axe", "Leather Shield"] },
  bandit: { name: "Bandit", description: "A cunning rogue who thrives on stealth and surprise. Skilled with bows and blades, the Bandit prefers to strike from the shadows, relying on speed and precision. Their tactics make them unpredictable foes in any encounter.", stats: { Vigor: 10, Mind: 11, Endurance: 10, Strength: 9, Dexterity: 13, Intelligence: 9, Faith: 8, Arcane: 14 }, items: ["Shortbow", "Knife", "Buckler"] },
  astrologer: { name: "Astrologer", description: "A learned scholar of the stars, master of sorcery and the mysteries of the cosmos. The Astrologer wields devastating magical power, channeling glintstone spells to devastate enemies from afar. They are fragile in melee but unmatched in arcane might.", stats: { Vigor: 9, Mind: 15, Endurance: 9, Strength: 8, Dexterity: 12, Intelligence: 16, Faith: 7, Arcane: 9 }, items: ["Glintstone Staff", "Short Sword"] },
  prophet: { name: "Prophet", description: "A visionary exiled for their divine revelations. The Prophet possesses strong faith, harnessing holy incantations to heal allies and smite foes. Though physically weaker, their spiritual power makes them indispensable in dire battles.", stats: { Vigor: 10, Mind: 14, Endurance: 8, Strength: 11, Dexterity: 10, Intelligence: 7, Faith: 16, Arcane: 10 }, items: ["Spear", "Sacred Seal"] },
  samurai: { name: "Samurai", description: "A disciplined warrior from the Land of Reeds. The Samurai balances swordsmanship and archery, excelling in both close and long-range combat. Their elegance and precision make them lethal opponents, striking swiftly and decisively.", stats: { Vigor: 12, Mind: 11, Endurance: 13, Strength: 12, Dexterity: 15, Intelligence: 9, Faith: 8, Arcane: 8 }, items: ["Uchigatana", "Longbow"] },
  prisoner: { name: "Prisoner", description: "A mysterious figure bound in iron. The Prisoner wields both magic and blade, combining physical strikes with sorcery. Once shackled and forgotten, they now roam free, dangerous in both mind and body.", stats: { Vigor: 11, Mind: 12, Endurance: 11, Strength: 11, Dexterity: 14, Intelligence: 14, Faith: 6, Arcane: 9 }, items: ["Estoc", "Glintstone Staff"] },
  confessor: { name: "Confessor", description: "A shadowy agent of the church, skilled in both sorcery and steel. The Confessor is versatile, capable of supporting allies or dispatching enemies quietly. They serve as spies and enforcers, hiding their true faith behind secrecy.", stats: { Vigor: 10, Mind: 13, Endurance: 10, Strength: 12, Dexterity: 12, Intelligence: 9, Faith: 14, Arcane: 9 }, items: ["Broadsword", "Sacred Seal", "Blue Crest Shield"] },
  wretch: { name: "Wretch", description: "A forsaken soul cast into the world with nothing but a crude club. The Wretch is weak and untrained, yet their emptiness is their greatest strength, offering the freedom to grow into anything. They represent the purest path of potential.", stats: { Vigor: 10, Mind: 10, Endurance: 10, Strength: 10, Dexterity: 10, Intelligence: 10, Faith: 10, Arcane: 10 }, items: ["Club"] }
};

document.querySelectorAll(".class-img").forEach(img => {
  img.addEventListener("click", () => {
    const data = classData[img.dataset.class];
    if (!data) return;
    const statsHTML = Object.entries(data.stats).map(([stat, value]) => `<div class="stat"><span>${stat}</span><span>${value}</span></div>`).join("");
    const itemsHTML = data.items.map(item => `<li>${item}</li>`).join("");
    document.getElementById("class-info").innerHTML = `
      <h3 class="text-gold">${data.name}</h3>
      <p><em>${data.description}</em></p>
      <div class="stat-grid">${statsHTML}</div>
      <h5 class="mt-3 text-gold">Starting Items</h5>
      <ul>${itemsHTML}</ul>
    `;
    document.getElementById("class-info").classList.remove("d-none");
  });
});

const loreData = {
  world: "The Lands Between is a vast and mystical realm blessed by the power of the Elden Ring and the Erdtree...",
  bosses: "Elden Ring features a plethora of formidable bosses, each guarding a Great Rune and playing a pivotal role in the game's lore...",
  gameplay: "Elden Ring offers a vast open world, allowing players to explore diverse landscapes, from the rolling fields of Limgrave to the treacherous peaks..."
};

document.querySelectorAll(".lore-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const info = loreData[btn.dataset.info];
    const loreBox = document.getElementById("lore-info");
    loreBox.innerHTML = `<p>${info}</p>`;
    loreBox.classList.remove("d-none");
  });
});

const bossData = {
  godrick: {
    name: "Godrick the Grafted",
    lore: "Remembrance of Godrick, the Grafted. Godrick is a descendant of the Golden Lineage. His divine blood was diluted, and he grafted the limbs of others onto his body in desperation for power. He rules over Stormveil Castle, seeking to prove his worthiness as a ruler."
  },
  rennala: {
    name: "Rennala, Queen of the Full Moon",
    lore: "Remembrance of Rennala. Rennala was the heiress of the Carian Royal Family and master of the Raya Lucaria Academy. She charmed the academy with lunar magic and led the Glintstone Knights, but her life became tragic following the shattering of the Elden Ring."
  },
  radahn: {
    name: "Starscourge Radahn",
    lore: "Remembrance of Radahn. Radahn was a formidable general and master of gravitational magic, who saved Sellia by conquering the stars. Known as the Starscourge, he eventually succumbed to the rot that plagued his body."
  },
  regal: {
    name: "Regal Ancestor Spirit",
    lore: "Remembrance of the Regal Ancestor Spirit. This ethereal, deer-like creature is a manifestation of ancestral spirits worshipped by the horned folk in Nokron. It embodies the principle of life sprouting from death, with new growth springing from its great horns."
  },
  rykard: {
    name: "Rykard, Lord of Blasphemy",
    lore: "Remembrance of Rykard. Son of Radagon and Rennala, Rykard fused with a great serpent to become the God-Devouring Serpent. He resides in Volcano Manor, leading a rebellion against the Golden Order."
  },
  morgott: {
    name: "Morgott, the Omen King",
    lore: "Remembrance of Morgott. Morgott, born with accursed blood, is an Omen and the rightful heir to the Golden Lineage. He concealed his identity and rules as the Omen King to uphold his family's legacy."
  },
  astel: {
    name: "Astel, Naturalborn of the Void",
    lore: "Remembrance of Astel. A cosmic entity connected to the stars, Astel is a malformed star that destroyed an Eternal City and possesses void powers, radiating immense celestial energy."
  },
  fortissax: {
    name: "Lichdragon Fortissax",
    lore: "Lichdragon Fortissax was once an Ancient Dragon renowned as the mightiest boulderstone, famed for wielding twin red lightning stakes and a friend to Godwyn."
  },
  malenia: {
    name: "Malenia, Blade of Miquella",
    lore: "Remembrance of Malenia. Sister of Miquella, a warrior of unmatched skill, who became a vessel for the Scarlet Rot. Her battles are legendary, and she embodies both beauty and lethal grace."
  },
  mohg: {
    name: "Mohg, Lord of Blood",
    lore: "Remembrance of Mohg. Mohg, twin brother of Morgott, embraced the Omen curse and sought godhood through blood rituals. He rules over Mohgwyn Palace, corrupting those around him."
  },
  firegiant: {
    name: "Fire Giant",
    lore: "Remembrance of the Fire Giant. Once a guardian of the flame in the Lands Between, the Fire Giant now embodies molten rage and defends his domain with immense power."
  },
  placidusax: {
    name: "Dragonlord Placidusax",
    lore: "Remembrance of Dragonlord Placidusax. An ancient red dragon of immense size, Placidusax commands sky and flame, dominating its territory with aerial might."
  },
  maliketh: {
    name: "Maliketh, the Black Blade",
    lore: "Remembrance of Maliketh. Guardian of the Rune of Death, Maliketh wields the cursed Black Blade and moves with deadly precision to maintain the balance of life and death."
  },
  godfrey: {
    name: "Godfrey, First Elden Lord",
    lore: "Remembrance of Godfrey. The first Elden Lord and consort of Queen Marika, Godfrey is a legendary warrior who once conquered kingdoms and now returns in memory to test new challengers."
  },
  eldenbeast: {
    name: "Elden Beast",
    lore: "Remembrance of the Elden Beast. The final form of the Elden Ring's power, this cosmic creature represents the will of the Greater Will itself, an immense celestial being embodying creation and order."
  }
};


document.querySelectorAll("#bosses-part1 .boss-img").forEach(img => {
  img.addEventListener("click", () => {
    const data = bossData[img.dataset.boss];
    if (!data) return;
    document.getElementById("boss-info-1").innerHTML = `
      <h3 class="text-gold">${data.name}</h3>
      <p>${data.lore}</p>
    `;
    document.getElementById("boss-info-1").classList.remove("d-none");
  });
});


document.querySelectorAll("#bosses-part2 .boss-img").forEach(img => {
  img.addEventListener("click", () => {
    const data = bossData[img.dataset.boss];
    if (!data) return;
    document.getElementById("boss-info-2").innerHTML = `
      <h3 class="text-gold">${data.name}</h3>
      <p>${data.lore}</p>
    `;
    document.getElementById("boss-info-2").classList.remove("d-none");
  });
});
