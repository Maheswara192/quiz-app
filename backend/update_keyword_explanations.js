require('dotenv').config();
const mongoose = require('mongoose');
const Keyword = require('./models/Keyword');

const explanations = {
    // Reflection of Light at Curved Surfaces
    'Concave Mirror': 'A spherical mirror with its reflecting surface curved inwards, often used to converge light.',
    'Convex Mirror': 'A spherical mirror with its reflecting surface curved outwards, used mainly for safe rear-view vision.',
    'Focal Length': 'The distance between the pole and the principal focus of a mirror or lens.',
    'Radius of Curvature': 'The radius of the sphere of which the reflecting surface of a spherical mirror forms a part.',
    'Magnification': 'The ratio of the height of the image to the height of the object, showing size change.',
    'Principal Axis': 'An imaginary straight line passing through the center of curvature and the pole of a mirror.',
    'Real Image': 'An image formed when light rays meet directly at a point; it can be projected on a screen.',
    'Virtual Image': 'An image formed when light rays appear to meet at a point but do not actually meet; cannot be screen projected.',

    // Chemical Equations
    'Reactants': 'Substances that take part and undergo change in a chemical reaction.',
    'Products': 'The output substances that are produced or formed at the end of a chemical reaction.',
    'Balanced Equation': 'A chemical equation where the number of atoms of each element is equal on both sides.',
    'Combination Reaction': 'A reaction in which two or more substances combine to form a single product.',
    'Decomposition Reaction': 'A reaction where a single substance breaks down into two or more simpler substances.',
    'Displacement Reaction': 'A reaction where a higher reactive element displaces a lower reactive element from its compound.',
    'Exothermic Reaction': 'A chemical reaction that releases energy, usually in the form of heat or light.',
    'Endothermic Reaction': 'A chemical reaction that absorbs energy, cooling its immediate surroundings.',

    // Acids, Bases and Salts
    'pH Scale': 'A scale ranging from 0 to 14 used to measure how acidic or basic a substance is.',
    'Litmus Paper': 'A pH indicator paper made from lichen that turns red in acids and blue in bases.',
    'Neutralization': 'A chemical reaction where an acid and a base react to form salt and water.',
    'Strong Acid': 'An acid that dissociates completely in water to release a high amount of hydrogen ions (H+).',
    'Strong Base': 'A base that dissociates completely in water to release a high amount of hydroxide ions (OH-).',
    'Sodium Hydroxide': 'A strong, caustic base with formula NaOH, highly useful in manufacturing soaps and paper.',
    'Indicators': 'Substances that change color as the pH of a solution changes.',
    'Salts': 'Ionic compounds made of a cation from a base and an anion from an acid.',

    // Refraction of Light at Curved Surfaces
    'Snell\'s Law': 'A law stating that the ratio of the sine of the angle of incidence to the angle of refraction is constant.',
    'Refractive Index': 'The ratio of the speed of light in a vacuum to the speed of light in a second medium.',
    'Convex Lens': 'A lens which is thicker at the center and thinner at edges, capable of converging light.',
    'Concave Lens': 'A lens which is thinner at the center and thicker at edges, capable of diverging light.',
    'Optical Center': 'The geometric center point of a lens through which light passes undeviated.',
    'Principal Focus': 'The point on the principal axis where rays parallel to the axis meet or appear to meet after passing.',
    'Lens Formula': 'A mathematical relation between focal length (f), object distance (u), and image distance (v): 1/f = 1/v - 1/u.',
    'Total Internal Reflection': 'The complete reflection of a ray of light within a dense medium back into it, when hitting a boundary at a high angle.',

    // Human Eye and Colourful World
    'Myopia': 'Near-sightedness; a condition where nearby objects are clear but distant objects are blurry.',
    'Hypermetropia': 'Far-sightedness; a condition where distant objects are clear but nearby objects are blurry.',
    'Presbyopia': 'An age-related condition where the eye loses its ability to focus on nearby objects.',
    'Power of Accommodation': 'The ability of the eye lens to adjust its focal length using ciliary muscles.',
    'Dispersion': 'The splitting of white light into its constituent seven colors as it passes through a prism.',
    'Spectrum': 'The band of colors formed due to the dispersion of white light.',
    'Scattering of Light': 'The deflecting or spreading and bending of light rays by particles in its path.',
    'Tyndall Effect': 'The scattering of a beam of light by medium particles in a colloid or suspension.',

    // Structure of Atom
    'Quantum Numbers': 'A set of four numbers used to describe the energy level and behavior of an electron in an atom.',
    'Electron Configuration': 'The arrangement or distribution of electrons in the orbitals around an atomic nucleus.',
    'Bohr Model': 'An atomic model where electrons travel in circular, stationary orbits of fixed energy around the nucleus.',
    'Orbitals': 'Regions around an atomic nucleus where there is high probability of finding an electron.',
    'Valence Electrons': 'Electrons located in the outermost shell or orbit of an atom.',
    'Pauli\'s Exclusion Principle': 'The rule that no two electrons in an atom can have the same set of four quantum numbers.',
    'Hund\'s Rule': 'A rule stating that single electron filling of subshell orbitals occurs before pairing up.',
    'Aufbau Principle': 'The rule that electrons occupy the lowest energy orbitals available before filling higher ones.',

    // Classification of Elements - The Periodic Table
    'Atomic Radius': 'The distance from the center of the nucleus to the outermost shell of an atom.',
    'Electronegativity': 'The measure of tendency of an atom to attract a bonding pair of electrons.',
    'Ionization Energy': 'The minimum amount of energy required to remove the most loosely bound electron from an atom.',
    'Periods': 'Horizontal rows in the periodic table representing increasing atomic numbers.',
    'Groups': 'Vertical columns in the periodic table containing elements with similar chemical behaviors.',
    'Valency': 'The combining capacity of an atom based on electrons it can lose, gain, or share.',
    'Mendeleev': 'The scientist who created the first widely used periodic table ordered by atomic masses.',
    'Modern Periodic Law': 'The law that properties of elements are periodic functions of their atomic numbers.',

    // Chemical Bonding
    'Ionic Bond': 'A chemical bond formed by the complete transfer of electrons from one atom to another.',
    'Covalent Bond': 'A chemical bond formed by the sharing of one or more electron pairs between atoms.',
    'Octet Rule': 'The rule that atoms lose, gain, or share electrons to achieve 8 electrons in their outer shell.',
    'Lewis Dot Structure': 'Diagrams that show the bonding between atoms and lone pairs of electrons in subshells.',
    'VSEPR Theory': 'A theory used to predict the geometry or shape of individual molecules by repulsion values.',
    'Hybridization': 'The mixing of atomic orbitals of same atom to form equivalent new hybrid orbitals.',
    'Single Bond': 'A covalent bond in which one pair of electrons is shared between two atoms.',
    'Double Bond': 'A covalent bond involving the sharing of two pairs of electrons between two atoms.',

    // Electric Current
    'Ohm\'s Law': 'States that the current through a conductor is directly proportional to voltage across it.',
    'Resistance': 'The opposition that a substance offers to the flow of electric current.',
    'Resistivity': 'A fundamental property of a material to resist the flow of electric current independently of its shape.',
    'Potential Difference': 'The work done in moving a unit positive charge from one point to another; voltage.',
    'Series Circuit': 'A circuit in which components are connected in a single continuous loop or path.',
    'Parallel Circuit': 'A circuit with multiple paths for the electrical current to flow across.',
    'Electric Power': 'The rate at which electrical energy is consumed or dissipated in a circuit.',
    'Joule\'s Law': 'States that heat produced in a resistor is proportional to the square of current and total time.',

    // Electromagnetism
    'Magnetic Field': 'A region around a magnetic material or moving charge where magnetism force acts.',
    'Electromagnetic Induction': 'The production of electromotive force or voltage across a conductor in a changing magnetic field.',
    'Solenoid': 'A coil of wire designed to create a strong magnetic field when carrying an electric current.',
    'Faraday\'s Law': 'States that a changing magnetic flux induces an electromotive force (EMF) in a coil.',
    'Fleming\'s Left Hand Rule': 'Used to find the direction of force on a current-carrying wire in a magnetic field.',
    'Fleming\'s Right Hand Rule': 'Used to find the direction of induced current in a conductor moving in a magnetic field.',
    'Electric Motor': 'A device that converts electrical energy into mechanical energy.',
    'Generator': 'A device that converts mechanical energy into electrical energy.',

    // Principles of Metallurgy
    'Ores': 'Natural rocks or minerals from which a metal can be extracted profitably.',
    'Minerals': 'Naturally occurring inorganic substances with a definite chemical composition.',
    'Roasting': 'Heating of ore strongly in presence of excess air below its melting point.',
    'Calcination': 'Heating of ore strongly in absence of air to expel water or carbon dioxide.',
    'Smelting': 'The extraction of metal from its ore by a process involving heating and melting with fluxes.',
    'Refining': 'The process of purifying an impure metal to remove gangue and other minerals.',
    'Gangue': 'The clayey, sandy, or earthy impurities associated with an ore.',
    'Froth Floatation': 'A method used to separate sulphide ores from gangs using froth or foam.',

    // Carbon and its Compounds
    'Catenation': 'The unique ability of carbon to form long chains or rings by bonding with itself.',
    'Tetravalency': 'Carbon has four valence electrons, allowing it to form bonds with up to four other atoms.',
    'Allotropes': 'Different crystalline Forms of the same element, like diamond and graphite for Carbon.',
    'Hydrocarbons': 'Organic compounds consisting entirely of hydrogen and carbon atoms.',
    'Alkanes': 'Saturated hydrocarbons with only single bonds between carbon atoms.',
    'Alkenes': 'Unsaturated hydrocarbons containing at least one double bond between carbon atoms.',
    'Functional Groups': 'Specific groups of atoms within molecules that govern their chemical behavior.',
    'Saponification': 'The chemical reaction of making soap by boiling fats or oils with an alkali.'
};

async function updateExplanations() {
    await mongoose.connect(process.env.MONGO_URI);
    
    try {
        console.log('Updating keyword explanations in Database...');
        
        let counter = 0;
        
        for (const [word, explanation] of Object.entries(explanations)) {
            const result = await Keyword.updateMany(
                { word: word }, 
                { explanation: explanation }
            );
            
            if (result.matchedCount > 0) {
                counter += result.matchedCount;
            }
        }
        
        console.log(`\n✅ Updated short definitions/explanations for ${counter} keywords.`);
    } catch (err) {
        console.error('Error updating explanations:', err);
    } finally {
        await mongoose.disconnect();
    }
}

updateExplanations();
