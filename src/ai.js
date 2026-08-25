const fallbacks = [
  {
    keywords: ["water", "h2o", "ice", "steam", "solvent"],
    response: "Water (H2O) is a polar inorganic compound. Each molecule consists of one oxygen atom covalently bonded to two hydrogen atoms. Because water is polar, it forms hydrogen bonds and has a high specific heat capacity, high surface tension, and strong solvent ability. It is essential for life."
  },
  {
    keywords: ["carbon dioxide", "co2", "dry ice", "carbon-dioxide"],
    response: "Carbon dioxide (CO2) is a molecule made of one carbon atom double-bonded to two oxygen atoms. It is released during respiration and combustion, and it is used by plants in photosynthesis. It is also a greenhouse gas that helps trap heat in the atmosphere."
  },
  {
    keywords: ["salt", "nacl", "sodium chloride", "table salt"],
    response: "Sodium chloride (NaCl) is an ionic compound made of Na+ and Cl− ions. The ions are arranged in a crystal lattice, and the attraction between opposite charges gives salt its solid structure. It forms through ionic bonding, where sodium transfers an electron to chlorine."
  },
  {
    keywords: ["acid", "base", "ph", "alkali", "neutralize", "neutralise"],
    response: "Acids are substances that give off H+ ions in water and usually have a pH below 7. Bases accept H+ or provide OH− ions and usually have a pH above 7. A pH of 7 is neutral. When acids and bases react, they can neutralize each other to form salt and water."
  },
  {
    keywords: ["periodic table", "element", "atomic number", "periodic"],
    response: "The periodic table organizes chemical elements by increasing atomic number, which is the number of protons in the nucleus. Elements in the same column, or group, usually have similar chemical properties. Rows are called periods."
  },
  {
    keywords: ["bond", "covalent", "ionic", "metallic", "chemical bond"],
    response: "Chemical bonds hold atoms together. Covalent bonds involve shared electrons, ionic bonds involve transfer of electrons and electrostatic attraction, and metallic bonds involve a shared sea of electrons among metal atoms. The bond type depends on the atoms involved."
  },
  {
    keywords: ["photosynthesis", "glucose", "plant"],
    response: "Photosynthesis is the process plants use to make glucose from carbon dioxide and water using light energy captured by chlorophyll. The simplified reaction is: 6CO2 + 6H2O + light → C6H12O6 + 6O2."
  },
  {
    keywords: ["organic", "alkane", "alkene", "hydrocarbon"],
    response: "Organic chemistry is the study of carbon-containing compounds. Hydrocarbons contain only hydrogen and carbon. Alkanes have single bonds, alkenes contain at least one double bond, and alkynes contain at least one triple bond."
  },
  {
    keywords: ["quantum", "orbital", "schrodinger", "electron cloud"],
    response: "Quantum chemistry explains matter using quantum mechanics. Electrons are not in fixed paths like planets; instead, they occupy orbitals, which are regions of probability. The Schrödinger equation describes how the electron wave function behaves."
  },
  {
    keywords: ["reaction", "exothermic", "endothermic", "catalyst"],
    response: "A chemical reaction rearranges atoms and bonds to form new substances. Exothermic reactions release heat, endothermic reactions absorb heat, and catalysts speed up reactions by lowering activation energy without being used up."
  },
  {
    keywords: ["molecule", "atom", "electron", "proton", "neutron"],
    response: "Atoms are the basic units of matter. They contain protons and neutrons in the nucleus, with electrons moving around the nucleus. Molecules are formed when two or more atoms are chemically bonded together."
  }
];

export async function askAI(question) {
  const trimmedQuestion = (question || "").trim();

  if (!trimmedQuestion) {
    return "Please ask a chemistry question so I can help you.";
  }

  const cleanQuestion = trimmedQuestion.toLowerCase();

  for (const item of fallbacks) {
    if (item.keywords.some((keyword) => cleanQuestion.includes(keyword))) {
      return item.response;
    }
  }

  if (cleanQuestion.includes("how") || cleanQuestion.includes("why") || cleanQuestion.includes("what")) {
    return `Chemistry is the study of matter, its properties, and how substances change through reactions. For example, water is H2O, acids have low pH, and bonds determine how atoms connect. If you ask about a specific topic like water, acids, salts, atoms, or reactions, I can explain it in simple student-friendly language.`;
  }

  return "I can explain basic chemistry topics like water, acids, bases, molecules, bonds, reactions, and the periodic table. Try asking a question such as 'What is water?' or 'What is an ionic bond?'";
}
