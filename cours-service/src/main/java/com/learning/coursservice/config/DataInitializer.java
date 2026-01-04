package com.learning.coursservice.config;

import com.learning.coursservice.entity.Cours;
import com.learning.coursservice.entity.Professeur;
import com.learning.coursservice.repository.CoursRepository;
import com.learning.coursservice.repository.ProfesseurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final ProfesseurRepository professeurRepository;
    private final CoursRepository coursRepository;

    @Override
    public void run(String... args) throws Exception {
        if (professeurRepository.count() == 0) {
            // 1. Alaric Thorne (History/Architecture) - User ID 3
            Professeur alaric = Professeur.builder()
                    .nom("Alaric Thorne")
                    .email("alaric.thorne@cathedral.edu")
                    .specialite("Gothic History & Architecture")
                    .bio("A historian of the old world, specializing in the structural secrets of gothic cathedrals and the forgotten lives of medieval cities.")
                    .userId(3L)
                    .build();

            // 2. Seraphina Blackwood (Science/Alchemy) - User ID 4
            Professeur seraphina = Professeur.builder()
                    .nom("Seraphina Blackwood")
                    .email("seraphina.blackwood@cathedral.edu")
                    .specialite("Alchemy & Botany")
                    .bio("A master of the natural sciences, bridging the gap between ancient alchemy and modern chemistry.")
                    .userId(4L)
                    .build();

            // 3. Silas Vane (Philosophy/Logic) - User ID 5
            Professeur silas = Professeur.builder()
                    .nom("Silas Vane")
                    .email("silas.vane@cathedral.edu")
                    .specialite("Stoicism & Logic")
                    .bio("A philosopher of the stoic tradition, teaching the discipline of the mind and the structure of reason.")
                    .userId(5L)
                    .build();

            // 4. Elara Vance (Astronomy/Physics) - User ID 6
            Professeur elara = Professeur.builder()
                    .nom("Elara Vance")
                    .email("elara.vance@cathedral.edu")
                    .specialite("Celestial Mechanics")
                    .bio("An astronomer who maps the celestial spheres and studies the fundamental forces of the universe.")
                    .userId(6L)
                    .build();

            // 5. Orion Pendergast (Cryptography/Linguistics) - User ID 7
            Professeur orion = Professeur.builder()
                    .nom("Orion Pendergast")
                    .email("orion.pendergast@cathedral.edu")
                    .specialite("Cryptography & Ancient Scripts")
                    .bio("An archivist and cryptographer who sees code as the modern incarnation of ancient runes.")
                    .userId(7L)
                    .build();

            // --- RESTORED ORIGINAL PROFESSORS ---
            // Note: userId 8 corresponds to 'magister_alaric' (restored) in user-service (assuming auto-increment gives him 8)
            // We will use a placeholder ID for now, or try to match if we knew the ID.
            // Since we wiped the DB, IDs are reset.
            // student1=1, student2=2, prof1=3, prof2=4, prof3=5, prof4=6, prof5=7, magisterAlaric=8
            
            Professeur magisterAlaric = Professeur.builder()
                    .nom("Grand Magister Alaric")
                    .email("alaric@cathedral.knowledge")
                    .specialite("Arcane Arts")
                    .bio("Keeper of the Sacred Texts and Master of the Unseen.")
                    .userId(8L) 
                    .build();

            Professeur priestessElara = Professeur.builder()
                    .nom("High Priestess Elara")
                    .email("elara@cathedral.knowledge")
                    .specialite("Divine History")
                    .bio("Chronicler of the Ages and Voice of the Ancients.")
                    .userId(998L) // Placeholder
                    .build();

            Professeur alchemistThaddeus = Professeur.builder()
                    .nom("Alchemist Thaddeus")
                    .email("thaddeus@cathedral.knowledge")
                    .specialite("Alchemy & Potions")
                    .bio("Master of Transmutation and Brewer of Truth.")
                    .userId(999L) // Placeholder
                    .build();

            professeurRepository.saveAll(Arrays.asList(alaric, seraphina, silas, elara, orion, magisterAlaric, priestessElara, alchemistThaddeus));
            System.out.println("Professors initialized.");

            // --- COURSES ---

            // Alaric's Courses
            Cours c1 = Cours.builder()
                    .titre("Foundations of Gothic Architecture")
                    .description("Explore the engineering marvels and spiritual symbolism of the great cathedrals. Understand the transition from Romanesque to Gothic and the innovations of the flying buttress.")
                    .professeur(alaric)
                    .dureeHeures(12)
                    .niveau("INTERMEDIATE")
                    .categorie("History")
                    .keywords("Gothic Architecture, Cathedrals, Medieval Art")
                    .placesDisponibles(100)
                    .isActive(true)
                    .build();

            Cours c2 = Cours.builder()
                    .titre("The History of the Written Word")
                    .description("Trace the evolution of human record-keeping from clay tablets to the illuminated manuscripts of the scriptorium.")
                    .professeur(alaric)
                    .dureeHeures(8)
                    .niveau("BEGINNER")
                    .categorie("History")
                    .keywords("History of Writing, Books, Manuscripts")
                    .placesDisponibles(150)
                    .isActive(true)
                    .build();

            Cours c3 = Cours.builder()
                    .titre("Medieval Urbanism")
                    .description("An examination of daily life, trade, and governance within the walled cities of the Middle Ages.")
                    .professeur(alaric)
                    .dureeHeures(15)
                    .niveau("ADVANCED")
                    .categorie("History")
                    .keywords("Medieval City, Urban History, Middle Ages")
                    .placesDisponibles(60)
                    .isActive(true)
                    .build();

            // Seraphina's Courses
            Cours c4 = Cours.builder()
                    .titre("Introduction to Alchemy (Chemistry)")
                    .description("A rigorous introduction to the fundamental building blocks of matter. We strip away the mysticism to reveal the atomic truths.")
                    .professeur(seraphina)
                    .dureeHeures(10)
                    .niveau("BEGINNER")
                    .categorie("Science")
                    .keywords("Chemistry Basics, Atoms, Periodic Table")
                    .placesDisponibles(120)
                    .isActive(true)
                    .build();

            Cours c5 = Cours.builder()
                    .titre("Botany of the Shadow Gardens")
                    .description("Study the biological processes of plant life, focusing on photosynthesis and cellular respiration.")
                    .professeur(seraphina)
                    .dureeHeures(14)
                    .niveau("INTERMEDIATE")
                    .categorie("Science")
                    .keywords("Botany, Photosynthesis, Plant Biology")
                    .placesDisponibles(80)
                    .isActive(true)
                    .build();

            Cours c6 = Cours.builder()
                    .titre("Potions and Precipitates")
                    .description("Advanced study of chemical reactions, stoichiometry, and the formation of precipitates.")
                    .professeur(seraphina)
                    .dureeHeures(16)
                    .niveau("ADVANCED")
                    .categorie("Science")
                    .keywords("Chemical Reactions, Precipitation, Chemistry")
                    .placesDisponibles(40)
                    .isActive(true)
                    .build();

            // Silas's Courses
            Cours c7 = Cours.builder()
                    .titre("Stoicism for the Modern Scholar")
                    .description("Learn the ancient philosophy of endurance and self-control. Apply the teachings of Marcus Aurelius and Seneca.")
                    .professeur(silas)
                    .dureeHeures(8)
                    .niveau("BEGINNER")
                    .categorie("Philosophy")
                    .keywords("Stoicism, Philosophy, Marcus Aurelius")
                    .placesDisponibles(200)
                    .isActive(true)
                    .build();

            Cours c8 = Cours.builder()
                    .titre("Formal Logic and Rhetoric")
                    .description("An analysis of the structure of arguments, fallacies, and the mathematical foundations of logic.")
                    .professeur(silas)
                    .dureeHeures(12)
                    .niveau("INTERMEDIATE")
                    .categorie("Philosophy")
                    .keywords("Logic, Boolean Logic, Critical Thinking")
                    .placesDisponibles(100)
                    .isActive(true)
                    .build();

            Cours c9 = Cours.builder()
                    .titre("The Ethics of Knowledge")
                    .description("A critical look at the moral responsibilities of scientists and scholars.")
                    .professeur(silas)
                    .dureeHeures(10)
                    .niveau("ADVANCED")
                    .categorie("Philosophy")
                    .keywords("Ethics, Bioethics, Philosophy of Science")
                    .placesDisponibles(50)
                    .isActive(true)
                    .build();

            // Elara's Courses
            Cours c10 = Cours.builder()
                    .titre("Celestial Mechanics")
                    .description("Understand the gravitational forces that bind the solar system. We study Kepler's laws and orbital dynamics.")
                    .professeur(elara)
                    .dureeHeures(14)
                    .niveau("INTERMEDIATE")
                    .categorie("Science")
                    .keywords("Gravity, Orbital Mechanics, Astronomy")
                    .placesDisponibles(90)
                    .isActive(true)
                    .build();

            Cours c11 = Cours.builder()
                    .titre("Quantum Realms")
                    .description("A journey into the subatomic world where classical physics breaks down. Explore wave-particle duality.")
                    .professeur(elara)
                    .dureeHeures(18)
                    .niveau("ADVANCED")
                    .categorie("Science")
                    .keywords("Quantum Physics, Quantum Mechanics, Physics")
                    .placesDisponibles(40)
                    .isActive(true)
                    .build();

            Cours c12 = Cours.builder()
                    .titre("The Physics of Light")
                    .description("An investigation into the nature of light, optics, and the electromagnetic spectrum.")
                    .professeur(elara)
                    .dureeHeures(10)
                    .niveau("BEGINNER")
                    .categorie("Science")
                    .keywords("Light, Optics, Physics")
                    .placesDisponibles(120)
                    .isActive(true)
                    .build();

            // Orion's Courses
            Cours c13 = Cours.builder()
                    .titre("Deciphering Ancient Scripts")
                    .description("A linguistic adventure into the decoding of hieroglyphs, cuneiform, and other lost writing systems.")
                    .professeur(orion)
                    .dureeHeures(12)
                    .niveau("INTERMEDIATE")
                    .categorie("History")
                    .keywords("Rosetta Stone, Ancient Writing, Linguistics")
                    .placesDisponibles(80)
                    .isActive(true)
                    .build();

            Cours c14 = Cours.builder()
                    .titre("Algorithmic Runes")
                    .description("An introduction to the logic of algorithms and computational thinking. We treat code as a living language.")
                    .professeur(orion)
                    .dureeHeures(10)
                    .niveau("BEGINNER")
                    .categorie("Computer Science")
                    .keywords("Algorithms, Computer Science, Programming")
                    .placesDisponibles(150)
                    .isActive(true)
                    .build();

            Cours c15 = Cours.builder()
                    .titre("Cryptography through the Ages")
                    .description("From the Caesar cipher to modern RSA encryption, we explore the history and mathematics of keeping secrets.")
                    .professeur(orion)
                    .dureeHeures(16)
                    .niveau("ADVANCED")
                    .categorie("Computer Science")
                    .keywords("Cryptography, Encryption, Enigma Machine")
                    .placesDisponibles(60)
                    .isActive(true)
                    .build();

            // --- RESTORED ORIGINAL COURSES ---
            Cours oldC1 = Cours.builder()
                    .titre("Foundations of Arcane Logic")
                    .description("An introduction to the ancient principles that govern magical reasoning, sigil interpretation, and the logic behind spell construction.")
                    .professeur(magisterAlaric)
                    .dureeHeures(12)
                    .niveau("BEGINNER")
                    .categorie("Magic")
                    .placesDisponibles(250)
                    .isActive(true)
                    .build();

            Cours oldC2 = Cours.builder()
                    .titre("Advanced Sigil Weaving")
                    .description("A deep dive into the complex art of weaving sigils for protection, summoning, and enchantment.")
                    .professeur(magisterAlaric)
                    .dureeHeures(24)
                    .niveau("ADVANCED")
                    .categorie("Magic")
                    .placesDisponibles(50)
                    .isActive(true)
                    .build();

            Cours oldC3 = Cours.builder()
                    .titre("History of the First Age")
                    .description("A comprehensive study of the First Age, the rise of the Ancients, and the fall of the Golden City.")
                    .professeur(priestessElara)
                    .dureeHeures(18)
                    .niveau("INTERMEDIATE")
                    .categorie("History")
                    .placesDisponibles(100)
                    .isActive(true)
                    .build();

            Cours oldC4 = Cours.builder()
                    .titre("Introduction to Alchemy")
                    .description("Learn the basics of transmutation, the properties of matter, and the brewing of simple potions.")
                    .professeur(alchemistThaddeus)
                    .dureeHeures(10)
                    .niveau("BEGINNER")
                    .categorie("Alchemy")
                    .placesDisponibles(30)
                    .isActive(true)
                    .build();

            coursRepository.saveAll(Arrays.asList(
                    c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15,
                    oldC1, oldC2, oldC3, oldC4
            ));
            System.out.println("Courses initialized.");
        }
    }
}
