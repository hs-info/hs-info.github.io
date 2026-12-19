function externalPaperUrl(url) {
  if (!String(url).startsWith("papers/")) return url;

  const filename = String(url).slice("papers/".length).split("?")[0];
  return window.DROPBOX_PAPER_LINKS?.[filename] || url;
}

const publications = [
  {
    "id": "2027-integration-of-natural-enemies-refugia-plants-and-pathogen-infection-in-pest-management",
    "title": "Integration of Natural Enemies, Refugia Plants, and Pathogen Infection in Pest Management: Analysis of a Fractional-Order Eco-Epidemiological Model",
    "authors": "M. Luthfi, A. Suryanto, I. Darti, F.A. Abdullah, and H. Susanto",
    "year": 2027,
    "type": "article",
    "venue": "Science and Technology Indonesia 12, 178–197 (2027)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/sti-template.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Luthfi, A. Suryanto, I. Darti, F.A. Abdullah, and H. Susanto. Integration of Natural Enemies, Refugia Plants, and Pathogen Infection in Pest Management: Analysis of a Fractional-Order Eco-Epidemiological Model. Science and Technology Indonesia 12, 178–197 (2027)"
  },
  {
    "id": "2027-ecological-mechanisms-and-bifurcation-dynamics-in-a-mathematical-model-of-african-wild-dogs",
    "title": "Ecological mechanisms and bifurcation dynamics in a mathematical model of African wild dogs",
    "authors": "L. Owen, H. Fahlena, H. Susanto, R. Kusdiantara, G. Putra, and E. Soewono",
    "year": 2027,
    "type": "article",
    "venue": "Mathematics and Computers in Simulation 252, 155–173 (2027)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0378475426004209-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "L. Owen, H. Fahlena, H. Susanto, R. Kusdiantara, G. Putra, and E. Soewono. Ecological mechanisms and bifurcation dynamics in a mathematical model of African wild dogs. Mathematics and Computers in Simulation 252, 155–173 (2027)"
  },
  {
    "id": "2026-trajectory-based-functionals-for-detecting-exponential-growth-in-dynamical-systems",
    "title": "Trajectory-based functionals for detecting exponential growth in dynamical systems",
    "authors": "U.M. Rifanti, L. Aryati, N. Susyanto, and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "Chaos, Solitons & Fractals 213, 119243 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0960077926013846-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "U.M. Rifanti, L. Aryati, N. Susyanto, and H. Susanto. Trajectory-based functionals for detecting exponential growth in dynamical systems. Chaos, Solitons & Fractals 213, 119243 (2026)"
  },
  {
    "id": "2026-multiprecision-computation-of-bright-and-dark-solitons",
    "title": "Multiprecision computation of bright and dark solitons in the discrete nonlinear Schrödinger equation",
    "authors": "R. Kusdiantara, F.T. Adriano, and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "Physics Letters A 597, 132170 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S037596012600842X-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Kusdiantara, F.T. Adriano, and H. Susanto. Multiprecision computation of bright and dark solitons in the discrete nonlinear Schrödinger equation. Physics Letters A 597, 132170 (2026)"
  },
  {
    "id": "2026-is-there-an-accelerating-nonspreading-wave-packet",
    "title": "Is there an accelerating nonspreading wave packet in the Schrödinger equation with higher even-order dispersions?",
    "authors": "F.T. Adriano and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "Physics Letters A 598, 132195 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0375960126008674-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "F.T. Adriano and H. Susanto. Is there an accelerating nonspreading wave packet in the Schrödinger equation with higher even-order dispersions?. Physics Letters A 598, 132195 (2026)"
  },
  {
    "id": "2026-discrete-equations-and-autotraveling-kinks-of-the-6-model",
    "title": "Discrete equations and autotraveling kinks of the φ^6 model",
    "authors": "H. Susanto and N. Karjanto",
    "year": 2026,
    "type": "article",
    "venue": "Phys. Rev. E 113, 054216 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/gl98-n3yw.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and N. Karjanto. Discrete equations and autotraveling kinks of the φ^6 model. Phys. Rev. E 113, 054216 (2026)"
  },
  {
    "id": "2026-estimation-of-the-parameters-of-q-gaussian-distributions-in",
    "title": "Estimation of the parameters of q-Gaussian distributions in the standard map",
    "authors": "Zulkarnain, H. Susanto, and C.G. Antonopoulos",
    "year": 2026,
    "type": "article",
    "venue": "Chaos, Solitons & Fractals 202 (2), 117611 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0960077925016248-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Zulkarnain, H. Susanto, and C.G. Antonopoulos. Estimation of the parameters of q -Gaussian distributions in the standard map. Chaos, Solitons & Fractals 202 (2), 117611 (2026)"
  },
  {
    "id": "2026-existence-of-static-spacetimes-in-higher-dimensional-scalar",
    "title": "Existence of static spacetimes in higher-dimensional scalar–torsion theories with non-minimal derivative coupling",
    "authors": "B.E. Gunara, Mulyanto, R.H. Alineng, F.T. Akbar, and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "International Journal of Geometric Methods in Modern Physics 23 (4), 2550188 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/S0219887825501889.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "B.E. Gunara, Mulyanto, R.H. Alineng, F.T. Akbar, and H. Susanto. Existence of static spacetimes in higher-dimensional scalar–torsion theories with non-minimal derivative coupling. International Journal of Geometric Methods in Modern Physics 23 (4), 2550188 (2026)"
  },
  {
    "id": "2026-low-energy-and-low-thrust-exploration-tour-of-saturnian-moo",
    "title": "Low-energy and low-thrust exploration tour of Saturnian moons with full lunar surface coverage",
    "authors": "C. Pozzi, M. Pontani, A. Beolchi, H. Susanto, and E. Fantino",
    "year": 2026,
    "type": "article",
    "venue": "Acta Astronautica 245, 311-328 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0094576526001566-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "C. Pozzi, M. Pontani, A. Beolchi, H. Susanto, and E. Fantino. Low-energy and low-thrust exploration tour of Saturnian moons with full lunar surface coverage. Acta Astronautica 245, 311-328 (2026)"
  },
  {
    "id": "2026-maxwell-fronts-in-the-discrete-nonlinear-schrodinger-equati",
    "title": "Maxwell Fronts in the Discrete Nonlinear Schrödinger Equations with Competing Nonlinearities",
    "authors": "F.T. Adriano and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "Studies in Applied Mathematics 156 (2), e70191 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/Stud Appl Math - 2026 - Adriano - Maxwell Fronts in the Discrete Nonlinear Schr dinger Equations With Competing.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "F.T. Adriano and H. Susanto. Maxwell Fronts in the Discrete Nonlinear Schrödinger Equations with Competing Nonlinearities. Studies in Applied Mathematics 156 (2), e70191 (2026)"
  },
  {
    "id": "2026-model-free-forecasting-of-rogue-waves-using-reservoir-compu",
    "title": "Model-free forecasting of rogue waves using Reservoir Computing",
    "authors": "A.N. Hasmi and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "Communications in Nonlinear Science and Numerical Simulation 152, 109087 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S1007570425004988-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "A.N. Hasmi and H. Susanto. Model-free forecasting of rogue waves using Reservoir Computing. Communications in Nonlinear Science and Numerical Simulation 152, 109087 (2026)"
  },
  {
    "id": "2026-new-logarithmic-power-nonlinear-schrodinger-equations-with-",
    "title": "New logarithmic power nonlinear Schrödinger equations with super-Gaussons",
    "authors": "H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "Chaos, Solitons & Fractals 207, 118035 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0960077926001761-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto. New logarithmic power nonlinear Schrödinger equations with super-Gaussons. Chaos, Solitons & Fractals 207, 118035 (2026)"
  },
  {
    "id": "2026-pearl-supratransmission-in-a-boundary-driven-two-dimensiona",
    "title": "Pearl supratransmission in a boundary-driven two-dimensional nonlinear Schrödinger equation with a hole",
    "authors": "R. Kusdiantara and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "Phys. Rev. E 113, 064204 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/d4l3-yx9z.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Kusdiantara and H. Susanto. Pearl supratransmission in a boundary-driven two-dimensional nonlinear Schrödinger equation with a hole. Phys. Rev. E 113, 064204 (2026)"
  },
  {
    "id": "2026-periodic-solutions-in-kolmogorov-type-predatorprey-systems",
    "title": "Periodic Solutions in Kolmogorov-Type Predator–Prey Systems",
    "authors": "Michal Feckan, Julius Pacuta, and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "Differential Equations and Dynamical Systems 34, 181-193 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/s12591-024-00686-x.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Michal Feckan, Julius Pacuta, and H. Susanto. Periodic Solutions in Kolmogorov-Type Predator–Prey Systems. Differential Equations and Dynamical Systems 34, 181-193 (2026)"
  },
  {
    "id": "2026-phase-space-integrity-in-neural-network-models-of-hamiltoni",
    "title": "Phase space integrity in neural network models of Hamiltonian dynamics: A Lagrangian descriptor approach",
    "authors": "A.N. Hasmi, H. Hatzikirou, and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "Communications in Nonlinear Science and Numerical Simulation 160, 109956 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S1007570426003151-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "A.N. Hasmi, H. Hatzikirou, and H. Susanto. Phase space integrity in neural network models of Hamiltonian dynamics: A Lagrangian descriptor approach. Communications in Nonlinear Science and Numerical Simulation 160, 109956 (2026)"
  },
  {
    "id": "2026-q-learning-as-a-feedback-control-mechanism-in-deterministic",
    "title": "Q-learning as a feedback control mechanism in deterministic systems",
    "authors": "U.M. Rifanti, L. Aryati, N. Susyanto, and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "An International Journal of Optimization and Control: Theories & Applications 16 (4), 1273–1291 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/article_ijocta0261900751_bf7ec5.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "U.M. Rifanti, L. Aryati, N. Susyanto, and H. Susanto. Q-learning as a feedback control mechanism in deterministic systems. An International Journal of Optimization and Control: Theories & Applications 16 (4), 1273–1291 (2026)"
  },
  {
    "id": "2026-reliability-of-numerical-rogue-wave-simulations",
    "title": "Reliability of numerical rogue wave simulations",
    "authors": "A.N. Hasmi and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "Wave Motion 147, 103774 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0165212526000764-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "A.N. Hasmi and H. Susanto. Reliability of numerical rogue wave simulations. Wave Motion 147, 103774 (2026)"
  },
  {
    "id": "2026-spectral-and-dynamical-properties-of-the-fractional-nonline",
    "title": "Spectral and dynamical properties of the fractional nonlinear Schrödinger equation under harmonic confinement",
    "authors": "R. Kusdiantara, M. F. Adhari, H. A. Mardi, I. W. Sudiarta, and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "Chaos 36, 033109 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/033109_1_5.0307515.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Kusdiantara, M. F. Adhari, H. A. Mardi, I. W. Sudiarta, and H. Susanto. Spectral and dynamical properties of the fractional nonlinear Schrödinger equation under harmonic confinement. Chaos 36, 033109 (2026)"
  },
  {
    "id": "2026-supratransmission-in-lattices-with-purely-nonlinear-couplin",
    "title": "Supratransmission in lattices with purely nonlinear coupling",
    "authors": "D. Ahmad, T.-Y. Kim, A. Schiffer, JK Yang, and H. Susanto",
    "year": 2026,
    "type": "article",
    "venue": "Phys. Rev. E 113, 064205 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/x5m6-wqkm.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "D. Ahmad, T.-Y. Kim, A. Schiffer, JK Yang, and H. Susanto. Supratransmission in lattices with purely nonlinear coupling. Phys. Rev. E 113, 064205 (2026)"
  },
  {
    "id": "2026-the-effect-of-lattice-reordering-on-recurrence-in-disordere",
    "title": "The Effect of Lattice Reordering on Recurrence in Disordered Fermi-Pasta-Ulam-Tsingou-α System",
    "authors": "Zulkarnain, H. Susanto, C.G. Antonopoulos, and K. Mu'tamar",
    "year": 2026,
    "type": "chapter",
    "venue": "AIP Conference Proceedings 3389, 020002 (2026).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/020002_1_5.0318180.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Zulkarnain, H. Susanto, C.G. Antonopoulos, and K. Mu'tamar. The Effect of Lattice Reordering on Recurrence in Disordered Fermi-Pasta-Ulam-Tsingou-α System. AIP Conference Proceedings 3389 , 020002 (2026)."
  },
  {
    "id": "2026-uncontrolled-geostationary-satellites-mapping-periodic-tran",
    "title": "Uncontrolled geostationary satellites: mapping periodic transitions to chaos with Lagrangian Descriptors",
    "authors": "R. Flores, J. Daquin, M. Pontani, H. Susanto, and E. Fantino",
    "year": 2026,
    "type": "article",
    "venue": "Nonlinear Dynamics 114, 369 (2026)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/s11071-026-12249-6.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Flores, J. Daquin, M. Pontani, H. Susanto, and E. Fantino. Uncontrolled geostationary satellites: mapping periodic transitions to chaos with Lagrangian Descriptors. Nonlinear Dynamics 114, 369 (2026)"
  },
  {
    "id": "2025-a-finite-difference-method-with-symmetry-properties-for-the",
    "title": "A finite difference method with symmetry properties for the high-dimensional Bratu equation",
    "authors": "M.L. Shahab, H. Susanto, and Haralampos Hatzikirou",
    "year": 2025,
    "type": "article",
    "venue": "Applied Mathematics and Computation 489, 129136 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0096300324005976-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M.L. Shahab, H. Susanto, and Haralampos Hatzikirou. A finite difference method with symmetry properties for the high-dimensional Bratu equation. Applied Mathematics and Computation 489, 129136 (2025)"
  },
  {
    "id": "2025-a-reinforcement-learning-based-decision-support-system-for-",
    "title": "A Reinforcement Learning Based Decision-Support System for Mitigate Strategies During COVID-19: A Systematic Review",
    "authors": "U.M. Rifanti, L. Aryati, N. Susyanto, and H. Susanto",
    "year": 2025,
    "type": "article",
    "venue": "Jambura Journal of Biomathematics 6 (1), 60-70 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/30513-88348-2-PB.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "U.M. Rifanti, L. Aryati, N. Susyanto, and H. Susanto. A Reinforcement Learning Based Decision-Support System for Mitigate Strategies During COVID-19: A Systematic Review. Jambura Journal of Biomathematics 6 (1), 60-70 (2025)"
  },
  {
    "id": "2025-analyzing-mask-wearing-decisions-using-game-theory-and-the-",
    "title": "Analyzing Mask-Wearing Decisions Using Game Theory and the SIR Model with a Replicator Equation in Post-Pandemic Situations",
    "authors": "Y.N. Nasution, M.A. Rizqo, N. Nuraini, M. Apri, and H. Susanto",
    "year": 2025,
    "type": "article",
    "venue": "Communication in Biomathematical Sciences 9 (1), 1-14 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/25199-Article Text-97818-1-10-20251231.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Y.N. Nasution, M.A. Rizqo, N. Nuraini, M. Apri, and H. Susanto. Analyzing Mask-Wearing Decisions Using Game Theory and the SIR Model with a Replicator Equation in Post-Pandemic Situations. Communication in Biomathematical Sciences 9 (1), 1-14 (2025)"
  },
  {
    "id": "2025-corrigendum-to-neural-networks-for-bifurcation-and-linear-s",
    "title": "Corrigendum to \"Neural networks for bifurcation and linear stability analysis of steady states in partial differential equations\"",
    "authors": "M.L. Shahab and H. Susanto",
    "year": 2025,
    "type": "article",
    "venue": "Applied Mathematics and Computation 495, 129319 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0096300325000463-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M.L. Shahab and H. Susanto. Corrigendum to \"Neural networks for bifurcation and linear stability analysis of steady states in partial differential equations\". Applied Mathematics and Computation 495, 129319 (2025)"
  },
  {
    "id": "2025-exponential-asymptotics-of-dark-and-bright-solitons-in-the-",
    "title": "Exponential asymptotics of dark and bright solitons in the discrete nonlinear Schrödinger equation",
    "authors": "F.T. Adriano, A.N. Hasmi, R. Kusdiantara, and H. Susanto",
    "year": 2025,
    "type": "article",
    "venue": "Physica D 481, 134848 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0167278925003252-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "F.T. Adriano, A.N. Hasmi, R. Kusdiantara, and H. Susanto. Exponential asymptotics of dark and bright solitons in the discrete nonlinear Schrödinger equation. Physica D 481, 134848 (2025)"
  },
  {
    "id": "2025-exponential-asymptotics-of-quantum-droplets-and-bubbles",
    "title": "Exponential asymptotics of quantum droplets and bubbles",
    "authors": "F.T. Adriano and H. Susanto",
    "year": 2025,
    "type": "article",
    "venue": "Physica D 481, 134833 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0167278925003100-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "F.T. Adriano and H. Susanto. Exponential asymptotics of quantum droplets and bubbles. Physica D 481, 134833 (2025)"
  },
  {
    "id": "2025-from-snaking-to-isolas-a-one-active-site-approximation-in-d",
    "title": "From snaking to isolas: A one-active-site approximation in discrete optical cavities",
    "authors": "R. Kusdiantara, H. Susanto, and A.R. Champneys",
    "year": 2025,
    "type": "article",
    "venue": "Wave Motion 134, 103495 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S016521252500006X-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Kusdiantara, H. Susanto, and A.R. Champneys. From snaking to isolas: A one-active-site approximation in discrete optical cavities. Wave Motion 134, 103495 (2025)"
  },
  {
    "id": "2025-in-band-supratransmission-in-nonlinear-flat-band-lattices",
    "title": "In-band supratransmission in nonlinear flat band lattices",
    "authors": "R. Kusdiantara, M. Wijaya, M.F. Adhari, and H. Susanto",
    "year": 2025,
    "type": "article",
    "venue": "Chaos, Solitons & Fractals 201, 117168 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0960077925011816-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Kusdiantara, M. Wijaya, M.F. Adhari, and H. Susanto. In-band supratransmission in nonlinear flat band lattices. Chaos, Solitons & Fractals 201, 117168 (2025)"
  },
  {
    "id": "2025-learning-with-mandelbrot-and-julia-classification-of-fracta",
    "title": "Learning with Mandelbrot and Julia: Classification of fractal sets using machine learning",
    "authors": "V.R. Tjahjono, S.F. Feng, E.R.M. Putri, and H. Susanto",
    "year": 2025,
    "type": "article",
    "venue": "Nonlinear Dyn. 113, 31787–31800 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/s11071-025-11697-w.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "V.R. Tjahjono, S.F. Feng, E.R.M. Putri, and H. Susanto. Learning with Mandelbrot and Julia: Classification of fractal sets using machine learning. Nonlinear Dyn. 113, 31787–31800 (2025)"
  },
  {
    "id": "2025-nonlinear-states-of-the-conservative-complex-swifthohenberg",
    "title": "Nonlinear states of the conservative complex Swift–Hohenberg equation",
    "authors": "R. Kusdiantara and H. Susanto",
    "year": 2025,
    "type": "article",
    "venue": "Nonlinear Dynamics 113, 20121–20131 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/s11071-025-11195-z.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Kusdiantara and H. Susanto. Nonlinear states of the conservative complex Swift–Hohenberg equation. Nonlinear Dynamics 113, 20121–20131 (2025)"
  },
  {
    "id": "2025-physics-informed-neural-networks-for-high-dimensional-solut",
    "title": "Physics-informed neural networks for high-dimensional solutions and snaking bifurcations in nonlinear lattices",
    "authors": "M.L. Shahab, F.A. Suheri, R. Kusdiantara, and H. Susanto",
    "year": 2025,
    "type": "article",
    "venue": "Physica D 481, 134836 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0167278925003136-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M.L. Shahab, F.A. Suheri, R. Kusdiantara, and H. Susanto. Physics-informed neural networks for high-dimensional solutions and snaking bifurcations in nonlinear lattices. Physica D 481, 134836 (2025)"
  },
  {
    "id": "2025-spontaneous-symmetry-breaking-in-the-nonlinear-schrodinger-",
    "title": "Spontaneous symmetry-breaking in the nonlinear Schrödinger equation on star graphs with inhomogeneities",
    "authors": "R. Rusin and H. Susanto",
    "year": 2025,
    "type": "article",
    "venue": "Physica D 482, 134889 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0167278925003665-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Rusin and H. Susanto. Spontaneous symmetry-breaking in the nonlinear Schrödinger equation on star graphs with inhomogeneities. Physica D 482, 134889 (2025)"
  },
  {
    "id": "2025-supratransmission-of-rogue-wave-like-breathing-solitons",
    "title": "Supratransmission of rogue wave-like breathing solitons",
    "authors": "A.N. Hasmi and H. Susanto",
    "year": 2025,
    "type": "article",
    "venue": "Chaos, Solitons & Fractals 197, 116452 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0960077925004655-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "A.N. Hasmi and H. Susanto. Supratransmission of rogue wave-like breathing solitons. Chaos, Solitons & Fractals 197, 116452 (2025)"
  },
  {
    "id": "2025-transparent-pt-symmetric-nonlinear-networks",
    "title": "Transparent PT-symmetric nonlinear networks",
    "authors": "M.E. Akramov, J.R. Yusupov, M. Ehrhardt, H. Susanto, and D.U. Matrasulov",
    "year": 2025,
    "type": "article",
    "venue": "Phys. Scr. 100, 045209 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/ps_100_4_045209.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M.E. Akramov, J.R. Yusupov, M. Ehrhardt, H. Susanto, and D.U. Matrasulov. Transparent PT-symmetric nonlinear networks. Phys. Scr. 100, 045209 (2025)"
  },
  {
    "id": "2025-using-lagrangian-descriptors-to-reveal-the-phase-space-stru",
    "title": "Using Lagrangian descriptors to reveal the phase space structure of dynamical systems described by fractional differential equations: Application to the Duffing oscillator",
    "authors": "D. Theron, H. Susanto, M. Agaoglou, and C. Skokos",
    "year": 2025,
    "type": "article",
    "venue": "Communications in Nonlinear Science and Numerical Simulation 149, 108848 (2025)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S100757042500259X-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "D. Theron, H. Susanto, M. Agaoglou, and C. Skokos. Using Lagrangian descriptors to reveal the phase space structure of dynamical systems described by fractional differential equations: Application to the Duffing oscillator. Communications in Nonlinear Science and Numerical Simulation 149, 108848 (2025)"
  },
  {
    "id": "2024-a-deep-genetic-algorithm-deep-ga-approach-for-high-dimensio",
    "title": "A deep-genetic algorithm (deep-GA) approach for high-dimensional nonlinear parabolic partial differential equations",
    "authors": "E.R.M. Putri, M.L. Shahab, M. Iqbal, I. Mukhlash, A. Hakam, L. Mardianto, and H. Susanto",
    "year": 2024,
    "type": "article",
    "venue": "Computers & Mathematics with Applications 154, 120-127 (2024)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0898122123005126-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "E.R.M. Putri, M.L. Shahab, M. Iqbal, I. Mukhlash, A. Hakam, L. Mardianto, and H. Susanto. A deep-genetic algorithm (deep-GA) approach for high-dimensional nonlinear parabolic partial differential equations. Computers & Mathematics with Applications 154, 120-127 (2024)"
  },
  {
    "id": "2024-analysis-of-multistability-in-discrete-quantum-droplets-and",
    "title": "Analysis of multistability in discrete quantum droplets and bubbles",
    "authors": "R. Kusdiantara, H. Susanto, F.T. Adriano, and N. Karjanto",
    "year": 2024,
    "type": "article",
    "venue": "Chaos, Solitons & Fractals 187, 115410 (2024)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0960077924009627-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Kusdiantara, H. Susanto, F.T. Adriano, and N. Karjanto. Analysis of multistability in discrete quantum droplets and bubbles. Chaos, Solitons & Fractals 187, 115410 (2024)"
  },
  {
    "id": "2024-disordered-fput-hamiltonian-lattices-recurrence-breakdown-a",
    "title": "Disordered FPUT-α Hamiltonian Lattices: Recurrence breakdown and chaotic behavior",
    "authors": "Zulkarnain, H. Susanto, and C.G.Antonopoulos",
    "year": 2024,
    "type": "article",
    "venue": "Chaos, Solitons & Fractals 189 (1), 115570 (2024)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0960077924011226-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Zulkarnain, H. Susanto, and C.G.Antonopoulos. Disordered FPUT-α Hamiltonian Lattices: Recurrence breakdown and chaotic behavior. Chaos, Solitons & Fractals 189 (1), 115570 (2024)"
  },
  {
    "id": "2024-higher-order-composition-of-short-and-long-period-effects-f",
    "title": "Higher-order composition of short- and long-period effects for satellite analytical ephemeris computation",
    "authors": "M. Lara, E. Fantino, H. Susanto, and R. Flores",
    "year": 2024,
    "type": "article",
    "venue": "Communications in Nonlinear Science and Numerical Simulation 137, 108023 (2024)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S1007570424002089-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Lara, E. Fantino, H. Susanto, and R. Flores. Higher-order composition of short- and long-period effects for satellite analytical ephemeris computation. Communications in Nonlinear Science and Numerical Simulation 137, 108023 (2024)"
  },
  {
    "id": "2024-neural-networks-for-bifurcation-and-linear-stability-analys",
    "title": "Neural networks for bifurcation and linear stability analysis of steady states in partial differential equations",
    "authors": "M.L. Shahab and H. Susanto",
    "year": 2024,
    "type": "article",
    "venue": "Applied Mathematics and Computation 483, 128985 (2024)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0096300324004466-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M.L. Shahab and H. Susanto. Neural networks for bifurcation and linear stability analysis of steady states in partial differential equations. Applied Mathematics and Computation 483, 128985 (2024)"
  },
  {
    "id": "2024-visualizing-chaos-in-uncontrolled-geostationary-satellites",
    "title": "Visualizing chaos in uncontrolled geostationary satellites",
    "authors": "R. Flores, E. Fantino, J. Daquin, M. Pontani, and H. Susanto",
    "year": 2024,
    "type": "chapter",
    "venue": "6th International Workshop on Key Topics in Orbit Propagation Applied to Space Situational Awareness (KePASSA-24): Program & Abstract Book, 2024.",
    "links": [
      {
        "label": "PDF",
        "url": "papers/KEPASSA2024_abstract_V04.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Flores, E. Fantino, J. Daquin, M. Pontani, and H. Susanto. Visualizing chaos in uncontrolled geostationary satellites. 6th International Workshop on Key Topics in Orbit Propagation Applied to Space Situational Awareness (KePASSA-24): Program & Abstract Book, 2024."
  },
  {
    "id": "2023-a-moving-average-genetic-algorithm-ma-ga-for-estimating-the",
    "title": "A Moving Average Genetic Algorithm (MA-GA) for Estimating the COVID-19 Dynamic Based on a Stochastic SIRD Model",
    "authors": "E.R.M. Putri, A.E.W. Widianto, A. Hakam, V.R. Tjahjono, and H. Susanto",
    "year": 2023,
    "type": "chapter",
    "venue": "In: Adzkiya, D., Fahim, K. (eds) Applied and Computational Mathematics. ICoMPAC 2023. Springer Proceedings in Mathematics & Statistics, vol 455. Springer, Singapore (2024), pp. 159-176.",
    "links": [
      {
        "label": "PDF",
        "url": "papers/618778_1_En_13_Chapter_Author.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "E.R.M. Putri, A.E.W. Widianto, A. Hakam, V.R. Tjahjono, and H. Susanto. A Moving Average Genetic Algorithm (MA-GA) for Estimating the COVID-19 Dynamic Based on a Stochastic SIRD Model. In: Adzkiya, D., Fahim, K. (eds) Applied and Computational Mathematics. ICoMPAC 2023. Springer Proceedings in Mathematics & Statistics, vol 455. Springer, Singapore (2024), pp. 159-176."
  },
  {
    "id": "2023-surge-of-power-transmission-in-flat-and-nearly-flat-band-la",
    "title": "Surge of power transmission in flat and nearly flat band lattices",
    "authors": "H. Susanto, N. Lazarides, and I. Kourakis",
    "year": 2023,
    "type": "article",
    "venue": "Physical Review E 108, L052201 (2023)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevE.108.L052201.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, N. Lazarides, and I. Kourakis. Surge of power transmission in flat and nearly flat band lattices. Physical Review E 108, L052201 (2023)"
  },
  {
    "id": "2023-transparent-boundary-conditions-for-the-nonlocal-nonlinear-",
    "title": "Transparent boundary conditions for the nonlocal nonlinear Schrödinger equation: A model for reflectionless propagation of PT-symmetric solitons",
    "authors": "M.E. Akramov, J.R. Yusupov, M. Ehrhardt, H. Susanto, and D.U. Matrasulov",
    "year": 2023,
    "type": "article",
    "venue": "Physics Letters A 459, 128611 (2023)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0375960122006934-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M.E. Akramov, J.R. Yusupov, M. Ehrhardt, H. Susanto, and D.U. Matrasulov. Transparent boundary conditions for the nonlocal nonlinear Schrödinger equation: A model for reflectionless propagation of PT-symmetric solitons. Physics Letters A 459, 128611 (2023)"
  },
  {
    "id": "2022-a-new-estimation-method-for-covid-19-time-varying-reproduct",
    "title": "A new estimation method for COVID-19 time-varying reproduction number using active cases",
    "authors": "A. Hasan, H. Susanto, V. Tjahjono, R. Kusdiantara, E. Putri, N. Nuraini, and P. Hadisoemarto",
    "year": 2022,
    "type": "article",
    "venue": "Scientific Reports 12, 6675 (2022)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/s41598-022-10723-w.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "A. Hasan, H. Susanto, V. Tjahjono, R. Kusdiantara, E. Putri, N. Nuraini, and P. Hadisoemarto. A new estimation method for COVID-19 time-varying reproduction number using active cases. Scientific Reports 12, 6675 (2022)"
  },
  {
    "id": "2022-data-driven-modeling-and-forecasting-of-covid-19-outbreak-f",
    "title": "Data-driven modeling and forecasting of COVID-19 outbreak for public policy making",
    "authors": "A. Hasan, E.R.M. Putri, H. Susanto, and N. Nuraini",
    "year": 2022,
    "type": "article",
    "venue": "ISA Transactions 124, 135-143 (2022)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0019057821000306-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "A. Hasan, E.R.M. Putri, H. Susanto, and N. Nuraini. Data-driven modeling and forecasting of COVID-19 outbreak for public policy making. ISA Transactions 124, 135-143 (2022)"
  },
  {
    "id": "2022-dynamics-of-evanescently-coupled-laser-pairs-with-unequal-p",
    "title": "Dynamics of Evanescently-Coupled Laser Pairs With Unequal Pumping: Analysis Using a Three-Variable Reduction of the Coupled Rate Equations",
    "authors": "M. Adams, R. Al Seyab, I. Henning, H. Susanto, and M. Vaughan",
    "year": 2022,
    "type": "article",
    "venue": "IEEE J. Sel. Top. Quantum Electron. 28 (1), 1500709 (2022).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/Dynamics_of_Evanescently-Coupled_Laser_Pairs_With_Unequal_Pumping_Analysis_Using_a_Three-Variable_Reduction_of_the_Coupled_Rate_Equations.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Adams, R. Al Seyab, I. Henning, H. Susanto, and M. Vaughan. Dynamics of Evanescently-Coupled Laser Pairs With Unequal Pumping: Analysis Using a Three-Variable Reduction of the Coupled Rate Equations. IEEE J. Sel. Top. Quantum Electron. 28 (1), 1500709 (2022)."
  },
  {
    "id": "2022-energy-recurrence-breakdown-and-chaos-in-disordered-fermipa",
    "title": "Energy-recurrence breakdown and chaos in disordered Fermi–Pasta–Ulam–Tsingou lattices",
    "authors": "Zulkarnain, H.Susanto, and C.G.Antonopoulos",
    "year": 2022,
    "type": "article",
    "venue": "Chaos, Solitons & Fractals 165 (1), 112850 (2022)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0960077922010293-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Zulkarnain, H.Susanto, and C.G.Antonopoulos. Energy-recurrence breakdown and chaos in disordered Fermi–Pasta–Ulam–Tsingou lattices. Chaos, Solitons & Fractals 165 (1), 112850 (2022)"
  },
  {
    "id": "2022-modeling-covid-19-transmissions-and-evaluation-of-large-sca",
    "title": "Modeling COVID-19 Transmissions and Evaluation of Large Scale Social Restriction in Jakarta, Indonesia",
    "authors": "A. Hasan, Y. Nasution, H. Susanto, E. Putri, V. Tjahjono, D. Puspita, K. Sukandar, N. Nuraini, and Widyastuti",
    "year": 2022,
    "type": "article",
    "venue": "Communication in Biomathematical Sciences 5 (1), 90-100 (2022)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/17778-Article Text-61354-1-10-20220802.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "A. Hasan, Y. Nasution, H. Susanto, E. Putri, V. Tjahjono, D. Puspita, K. Sukandar, N. Nuraini, and Widyastuti. Modeling COVID-19 Transmissions and Evaluation of Large Scale Social Restriction in Jakarta, Indonesia. Communication in Biomathematical Sciences 5 (1), 90-100 (2022)"
  },
  {
    "id": "2022-networks-with-point-like-nonlinearities",
    "title": "Networks with point-like nonlinearities",
    "authors": "K. K. Sabirov, J. R. Yusupov, Kh. Sh. Matyokubov, H. Susanto, and D.U. Matrasulov",
    "year": 2022,
    "type": "article",
    "venue": "Nanosystems: Phys. Chem. Math. 13 (1), 30-35 (2022).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/NPCM131P30-35.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "K. K. Sabirov, J. R. Yusupov, Kh. Sh. Matyokubov, H. Susanto, and D.U. Matrasulov. Networks with point-like nonlinearities. Nanosystems: Phys. Chem. Math. 13 (1), 30-35 (2022)."
  },
  {
    "id": "2022-nonlocal-nonlinear-schrodinger-equation-on-metric-graphs-a-",
    "title": "Nonlocal nonlinear Schrödinger equation on metric graphs: A model for generation and transport of parity-time-symmetric nonlocal solitons in networks",
    "authors": "M. Akramov, K. Sabirov, D. Matrasulov, H. Susanto, S. Usanov, and O. Karpova",
    "year": 2022,
    "type": "article",
    "venue": "Phys. Rev. E 105, 054205 (2022)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevE.105.054205.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Akramov, K. Sabirov, D. Matrasulov, H. Susanto, S. Usanov, and O. Karpova. Nonlocal nonlinear Schrödinger equation on metric graphs: A model for generation and transport of parity-time-symmetric nonlocal solitons in networks. Phys. Rev. E 105, 054205 (2022)"
  },
  {
    "id": "2022-snakes-on-lieb-lattice",
    "title": "Snakes on Lieb lattice",
    "authors": "R. Kusdiantara, F.T. Akbar, N. Nuraini, B.E. Gunara and H. Susanto",
    "year": 2022,
    "type": "article",
    "venue": "Journal of Nonlinear Science 32, 59 (2022)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/Kusdiantara2022_Article_SnakesOnLiebLattice.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Kusdiantara, F.T. Akbar, N. Nuraini, B.E. Gunara and H. Susanto. Snakes on Lieb lattice. Journal of Nonlinear Science 32, 59 (2022)"
  },
  {
    "id": "2022-unidirectional-flow-of-symbiotic-solitons-and-nonlinear-mod",
    "title": "Unidirectional flow of symbiotic solitons and nonlinear modes of the Schrödinger equation with an external potential",
    "authors": "A. Javed, H. Susanto, R. Kusdiantara, and I.Kourakis",
    "year": 2022,
    "type": "article",
    "venue": "Eur. Phys. J. Plus 137, 1146 (2022)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/b7e1ef4f-4684-4051-ab91-adcac64ff448.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "A. Javed, H. Susanto, R. Kusdiantara, and I.Kourakis. Unidirectional flow of symbiotic solitons and nonlinear modes of the Schrödinger equation with an external potential. Eur. Phys. J. Plus 137, 1146 (2022)"
  },
  {
    "id": "2021-covid-19-outbreak-prediction-in-indonesia-based-on-machine-",
    "title": "COVID-19 Outbreak Prediction in Indonesia Based on Machine Learning and SIRD-Based Hybrid Methods",
    "authors": "E.R.M. Putri, M. Iqbal, M.L. Shahab, H.N. Fadhilah, I. Mukhlash, D.K. Arif, E. Apriliani, and H. Susanto",
    "year": 2021,
    "type": "article",
    "venue": "Nonlinear Dynamics and Systems Theory 21 (5), 494-509 (2021)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/COVID_NDST.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "E.R.M. Putri, M. Iqbal, M.L. Shahab, H.N. Fadhilah, I. Mukhlash, D.K. Arif, E. Apriliani, and H. Susanto. COVID-19 Outbreak Prediction in Indonesia Based on Machine Learning and SIRD-Based Hybrid Methods. Nonlinear Dynamics and Systems Theory 21 (5), 494-509 (2021)"
  },
  {
    "id": "2021-embedded-solitons-in-second-harmonic-generating-lattices",
    "title": "Embedded solitons in second-harmonic-generating lattices",
    "authors": "H. Susanto and B.A. Malomed",
    "year": 2021,
    "type": "article",
    "venue": "Chaos, Solitons & Fractals 142, 110534 (2021).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0960077920309267-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and B.A. Malomed. Embedded solitons in second-harmonic-generating lattices. Chaos, Solitons & Fractals 142, 110534 (2021)."
  },
  {
    "id": "2021-epidemic-modeling-of-covid-19-in-the-asean-countries-using-",
    "title": "Epidemic Modeling of COVID-19 in the ASEAN countries using a Genetic Partial Fitting Algorithm with the Presence of a Second Wave",
    "authors": "V.R. Tjahjono, H. Kurniawan, A. Hakam, E.R.M. Putri, and H. Susanto",
    "year": 2021,
    "type": "article",
    "venue": "Journal of Applied Science and Engineering 24 (6), 901-914 (2021)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/jase-202112-24-6-0011.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "V.R. Tjahjono, H. Kurniawan, A. Hakam, E.R.M. Putri, and H. Susanto. Epidemic Modeling of COVID-19 in the ASEAN countries using a Genetic Partial Fitting Algorithm with the Presence of a Second Wave. Journal of Applied Science and Engineering 24 (6), 901-914 (2021)"
  },
  {
    "id": "2021-mathematical-models-for-assessing-vaccination-scenarios-in-",
    "title": "Mathematical models for assessing vaccination scenarios in several provinces in Indonesia",
    "authors": "N. Nuraini, K.K. Sukandar, P. Hadisoemarto, H. Susanto, A.I. Hasan, and N. Sumarti",
    "year": 2021,
    "type": "article",
    "venue": "Infectious Disease Modelling 6, 1236-1258 (2021)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S2468042721000634-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "N. Nuraini, K.K. Sukandar, P. Hadisoemarto, H. Susanto, A.I. Hasan, and N. Sumarti. Mathematical models for assessing vaccination scenarios in several provinces in Indonesia. Infectious Disease Modelling 6, 1236-1258 (2021)"
  },
  {
    "id": "2021-removing-non-smoothness-in-solving-black-scholes-equation-u",
    "title": "Removing non-smoothness in solving Black-Scholes equation using a perturbation method",
    "authors": "E.R.M. Putri, L. Mardianto, A. Hakam, C. Imron and H. Susanto",
    "year": 2021,
    "type": "article",
    "venue": "Physics Letters A 402, 127367 (2021)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0375960121002310-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "E.R.M. Putri, L. Mardianto, A. Hakam, C. Imron and H. Susanto. Removing non-smoothness in solving Black-Scholes equation using a perturbation method. Physics Letters A 402, 127367 (2021)"
  },
  {
    "id": "2021-static-black-holes-in-higher-dimensional-einstein-skyrme-mo",
    "title": "Static black holes in higher dimensional Einstein-Skyrme models",
    "authors": "B.E. Gunara, F.T. Akbar, R. Fadli, D.M. Akbar, and H. Susanto",
    "year": 2021,
    "type": "article",
    "venue": "Adv. Theor. Math. Phys. 25 (2), 507-541 (2021)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/ATMP_25_02_A05.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "B.E. Gunara, F.T. Akbar, R. Fadli, D.M. Akbar, and H. Susanto. Static black holes in higher dimensional Einstein-Skyrme models. Adv. Theor. Math. Phys. 25 (2), 507-541 (2021)"
  },
  {
    "id": "2021-the-overlap-factor-model-of-spin-polarised-coupled-lasers",
    "title": "The Overlap Factor Model of Spin-Polarised Coupled Lasers",
    "authors": "M. Vaughan, H. Susanto, I. Henning and M. Adams",
    "year": 2021,
    "type": "article",
    "venue": "Photonics 2021 (8), 83.",
    "links": [
      {
        "label": "PDF",
        "url": "papers/photonics-08-00083-v2.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Vaughan, H. Susanto, I. Henning and M. Adams. The Overlap Factor Model of Spin-Polarised Coupled Lasers. Photonics 2021 (8), 83."
  },
  {
    "id": "2021-topological-edge-solitons-and-their-stability-in-a-nonlinea",
    "title": "Topological edge solitons and their stability in a nonlinear Su-Schrieffer-Heeger model",
    "authors": "Y.-P. Ma and H. Susanto",
    "year": 2021,
    "type": "article",
    "venue": "Phys. Rev. E 104, 054206 (2021)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevE.104.054206.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Y.-P. Ma and H. Susanto. Topological edge solitons and their stability in a nonlinear Su-Schrieffer-Heeger model. Phys. Rev. E 104, 054206 (2021)"
  },
  {
    "id": "2020-bloom-formation-and-turing-patterns-in-an-infochemical-medi",
    "title": "Bloom Formation and Turing Patterns in an Infochemical Mediated Multitrophic Plankton Model",
    "authors": "Plankton Model",
    "year": 2020,
    "type": "article",
    "venue": "T.A.S. Al-Karkhi, R. Kusdiantara, H. Susanto, and E.A. Codling International Journal of Bifurcation and Chaos 30 (10), 2030028 (2020).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/10.1142@S0218127420300281.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Plankton Model. Bloom Formation and Turing Patterns in an Infochemical Mediated Multitrophic Plankton Model. T.A.S. Al-Karkhi, R. Kusdiantara, H. Susanto, and E.A. Codling International Journal of Bifurcation and Chaos 30 (10), 2030028 (2020)."
  },
  {
    "id": "2020-branched-josephson-junctions-current-carrying-solitons-in-e",
    "title": "Branched Josephson junctions: Current carrying solitons in external magnetic fields",
    "authors": "D. Matrasulov, K. Sabirov, D. Babajanov and H. Susanto",
    "year": 2020,
    "type": "article",
    "venue": "EPL 130, 67002 (2020)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/Matrasulov_2020_EPL_130_67002.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "D. Matrasulov, K. Sabirov, D. Babajanov and H. Susanto. Branched Josephson junctions: Current carrying solitons in external magnetic fields. EPL 130, 67002 (2020)"
  },
  {
    "id": "2020-dynamics-of-laterally-coupled-pairs-of-spin-vcsels",
    "title": "Dynamics of Laterally-Coupled Pairs of Spin-VCSELs",
    "authors": "M. Vaughan, H. Susanto, I. Henning and M. Adams",
    "year": 2020,
    "type": "article",
    "venue": "IEEE Journal of Quantum Electronics 56 (3), 2400310 (2020)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/09062513.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Vaughan, H. Susanto, I. Henning and M. Adams. Dynamics of Laterally-Coupled Pairs of Spin-VCSELs. IEEE Journal of Quantum Electronics 56 (3), 2400310 (2020)"
  },
  {
    "id": "2020-forecasting-covid-19-epidemic-in-spain-and-italy-using-a-ge",
    "title": "Forecasting COVID-19 Epidemic in Spain and Italy Using A Generalized Richards Model with Quantified Uncertainty",
    "authors": "I. Darti, A. Suryanto, H.S. Panigoro and H. Susanto",
    "year": 2020,
    "type": "article",
    "venue": "Commun. Biomath. Sci. 3 (2), 90-100 (2020).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/14353-43299-1-PB.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "I. Darti, A. Suryanto, H.S. Panigoro and H. Susanto. Forecasting COVID-19 Epidemic in Spain and Italy Using A Generalized Richards Model with Quantified Uncertainty. Commun. Biomath. Sci. 3 (2), 90-100 (2020)."
  },
  {
    "id": "2020-how-many-can-you-infect-simple-and-naive-methods-of-estimat",
    "title": "How many can you infect? Simple (and naive) methods of estimating the reproduction number",
    "authors": "Simple (and naive) methods of estimating the reproduction number",
    "year": 2020,
    "type": "article",
    "venue": "H. Susanto, V.R. Tjahjono, A. Hasan, M.F. Kasim, N. Nuraini, E.R.M. Putri, R. Kusdiantara, and H. Kurniawan Commun. Biomath. Sci. 3 (1), 28-36 (2020)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/13808-39349-1-PB.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Simple (and naive) methods of estimating the reproduction number. How many can you infect? Simple (and naive) methods of estimating the reproduction number. H. Susanto, V.R. Tjahjono, A. Hasan, M.F. Kasim, N. Nuraini, E.R.M. Putri, R. Kusdiantara, and H. Kurniawan Commun. Biomath. Sci. 3 (1), 28-36 (2020)"
  },
  {
    "id": "2020-justification-of-the-lugiato-lefever-model-from-a-damped-dr",
    "title": "Justification of the Lugiato-Lefever Model from a Damped Driven φ^4 Equation",
    "authors": "F.T. Akbar, B.E. Gunara, and H. Susanto",
    "year": 2020,
    "type": "article",
    "venue": "Mathematics 2020, 8(5), 72756",
    "links": [
      {
        "label": "PDF",
        "url": "papers/mathematics-08-00727.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "F.T. Akbar, B.E. Gunara, and H. Susanto. Justification of the Lugiato-Lefever Model from a Damped Driven φ^4 Equation. Mathematics 2020, 8(5), 72756"
  },
  {
    "id": "2020-nontrivial-on-site-soliton-solutions-for-stationary-cubic-q",
    "title": "Nontrivial On-site Soliton Solutions for Stationary Cubic-Quintic Discrete Nonlinear Schrödinger Equation",
    "authors": "Cubic-Quintic Discrete Nonlinear Schrödinger Equation",
    "year": 2020,
    "type": "article",
    "venue": "H. Qausar, M. Ramli, S. Munzir, M. Syafwan, H. Susanto, and V. Halfiani IAENG International Journal of Applied Mathematics 50 (2), 1-5 (2020)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/IJAM_50_2_17.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Cubic-Quintic Discrete Nonlinear Schrödinger Equation. Nontrivial On-site Soliton Solutions for Stationary Cubic-Quintic Discrete Nonlinear Schrödinger Equation. H. Qausar, M. Ramli, S. Munzir, M. Syafwan, H. Susanto, and V. Halfiani IAENG International Journal of Applied Mathematics 50 (2), 1-5 (2020)"
  },
  {
    "id": "2020-reduction-of-a-damped-driven-klein-gordon-equation-into-a-d",
    "title": "Reduction of a damped, driven Klein-Gordon equation into a discrete nonlinear Schrödinger equation: Justification and numerical comparison",
    "authors": "Y. Muda, F.T. Akbar, R. Kusdiantara, B.E. Gunara, and H.Susanto",
    "year": 2020,
    "type": "article",
    "venue": "Asymptotic Analysis 120 (1-2), 73-86 (2020).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/EBSCO-FullText-04_11_2026.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Y. Muda, F.T. Akbar, R. Kusdiantara, B.E. Gunara, and H.Susanto. Reduction of a damped, driven Klein-Gordon equation into a discrete nonlinear Schrödinger equation: Justification and numerical comparison. Asymptotic Analysis 120 (1-2), 73-86 (2020)."
  },
  {
    "id": "2020-superspreading-in-early-transmissions-of-covid-19-in-indone",
    "title": "Superspreading in early transmissions of COVID-19 in Indonesia",
    "authors": "in Indonesia",
    "year": 2020,
    "type": "article",
    "venue": "A. Hasan, H. Susanto, M.F. Kasim, N. Nuraini, B. Lestari, D. Triany and W. Widyastuti Scientific Reports 10, 22386 (2020).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/s41598-020-79352-5.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "in Indonesia. Superspreading in early transmissions of COVID-19 in Indonesia. A. Hasan, H. Susanto, M.F. Kasim, N. Nuraini, B. Lestari, D. Triany and W. Widyastuti Scientific Reports 10, 22386 (2020)."
  },
  {
    "id": "2020-symmetry-breaking-bifurcations-in-the-nls-equation-with-an-",
    "title": "Symmetry breaking bifurcations in the NLS equation with an asymmetric delta potential",
    "authors": "R. Rusin, R. Marangell and H. Susanto",
    "year": 2020,
    "type": "article",
    "venue": "Nonlinear Dyn 100, 3815-3824 (2020)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/Rusin2020_Article_SymmetryBreakingBifurcationsIn.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Rusin, R. Marangell and H. Susanto. Symmetry breaking bifurcations in the NLS equation with an asymmetric delta potential. Nonlinear Dyn 100, 3815-3824 (2020)"
  },
  {
    "id": "2019-bottom-up-and-top-down-control-in-a-multitrophic-system-the",
    "title": "Bottom-up and top-down control in a multitrophic system: the role of nutrient limitation and infochemical-mediated predation in a plankton food-web model",
    "authors": "N.D. Walker, H. Susanto, M. Steinke, and E.A. Codling",
    "year": 2019,
    "type": "article",
    "venue": "Communication in Biomathematical Sciences 2 (2), 65-84 (2019)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/11030-33432-1-PB.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "N.D. Walker, H. Susanto, M. Steinke, and E.A. Codling. Bottom-up and top-down control in a multitrophic system: the role of nutrient limitation and infochemical-mediated predation in a plankton food-web model. Communication in Biomathematical Sciences 2 (2), 65-84 (2019)"
  },
  {
    "id": "2019-justification-of-the-discrete-nonlinear-schrodinger-equatio",
    "title": "Justification of the discrete nonlinear Schrödinger equation from a parametrically driven damped nonlinear Klein-Gordon equation and numerical comparisons",
    "authors": "Y. Muda, F.T. Akbar, R. Kusdiantara, B.E. Gunara, and H.Susanto",
    "year": 2019,
    "type": "article",
    "venue": "Physics Letters A 383, 1274-1282 (2019).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0375960119300805-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Y. Muda, F.T. Akbar, R. Kusdiantara, B.E. Gunara, and H.Susanto. Justification of the discrete nonlinear Schrödinger equation from a parametrically driven damped nonlinear Klein-Gordon equation and numerical comparisons. Physics Letters A 383, 1274-1282 (2019)."
  },
  {
    "id": "2019-local-and-global-existence-of-solutions-to-scalar-equations",
    "title": "Local and global existence of solutions to scalar equations on spatially at universe as a background with non-minimal coupling",
    "authors": "universe as a background with non-minimal coupling",
    "year": 2019,
    "type": "article",
    "venue": "F.T. Akbar, B,E. Gunara, M. Iqbal, and H. Susanto Advances in Theoretical and Mathematical Physics 23 (1), 1-26 (2019)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/ATMP_23_01_A01.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "universe as a background with non-minimal coupling. Local and global existence of solutions to scalar equations on spatially at universe as a background with non-minimal coupling. F.T. Akbar, B,E. Gunara, M. Iqbal, and H. Susanto Advances in Theoretical and Mathematical Physics 23 (1), 1-26 (2019)"
  },
  {
    "id": "2019-quantum-dynamics-of-a-parity-time-symmetric-kicked-particle",
    "title": "Quantum dynamics of a parity-time-symmetric kicked particle in a 1D box",
    "authors": "J. Yusupov, S. Rakhmanov, D. Matrasulov, and H Susanto",
    "year": 2019,
    "type": "article",
    "venue": "Journal of Physics A: Mathematical and Theoretical 52 (5), 055303 (2019).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/Yusupov_2019_J._Phys._A%3A_Math._Theor._52_055303.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "J. Yusupov, S. Rakhmanov, D. Matrasulov, and H Susanto. Quantum dynamics of a parity-time-symmetric kicked particle in a 1D box. Journal of Physics A: Mathematical and Theoretical 52 (5), 055303 (2019)."
  },
  {
    "id": "2019-rayleigh-ritz-approximation-for-the-stability-of-localised-",
    "title": "Rayleigh-Ritz approximation for the stability of localised waves",
    "authors": "R. Rusin and H. Susanto",
    "year": 2019,
    "type": "chapter",
    "venue": "AIP Conference Proceedings 2192 , 060016 (2019).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1.5139162.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Rusin and H. Susanto. Rayleigh-Ritz approximation for the stability of localised waves. AIP Conference Proceedings 2192 , 060016 (2019)."
  },
  {
    "id": "2019-snakes-in-square-honeycomb-and-triangular-lattices",
    "title": "Snakes in square, honeycomb and triangular lattices",
    "authors": "R. Kusdiantara and H. Susanto",
    "year": 2019,
    "type": "article",
    "venue": "Nonlinearity 32, 5170-5190 (2019)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/final.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Kusdiantara and H. Susanto. Snakes in square, honeycomb and triangular lattices. Nonlinearity 32, 5170-5190 (2019)"
  },
  {
    "id": "2019-soliton-and-breather-splitting-on-star-graphs-from-tricryst",
    "title": "Soliton and Breather Splitting on Star Graphs from Tricrystal Josephson Junctions",
    "authors": "H. Susanto, N. Karjanto, Zulkarnain, T. Nusantara, and T. Widjanarko",
    "year": 2019,
    "type": "article",
    "venue": "Symmetry 11 (2), 271 (2019).; Addendum",
    "links": [
      {
        "label": "PDF",
        "url": "papers/symmetry-11-00271-v2.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, N. Karjanto, Zulkarnain, T. Nusantara, and T. Widjanarko. Soliton and Breather Splitting on Star Graphs from Tricrystal Josephson Junctions. Symmetry 11 (2), 271 (2019).; Addendum"
  },
  {
    "id": "2019-stability-boundaries-in-laterally-coupled-pairs-of-semicond",
    "title": "Stability Boundaries in Laterally-Coupled Pairs of Semiconductor Lasers",
    "authors": "M. Vaughan, H. Susanto, N. Li, I. Henning, and M. Adams",
    "year": 2019,
    "type": "article",
    "venue": "Photonics 2019, 6, 74 (2019)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/photonics-06-00074.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Vaughan, H. Susanto, N. Li, I. Henning, and M. Adams. Stability Boundaries in Laterally-Coupled Pairs of Semiconductor Lasers. Photonics 2019, 6, 74 (2019)"
  },
  {
    "id": "2019-the-analytical-stability-of-pt-symmetry-multi-dimer",
    "title": "The analytical stability of pt-symmetry multi dimer",
    "authors": "M. S. Syahrul, M. Syafwan, A. Nazra, H. Susanto, N. Putri, and D. Sulistiowati",
    "year": 2019,
    "type": "chapter",
    "venue": "Journal of Physics: Conf. Series 1317 012009 (2019).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/Sari_Syahrul_2019.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. S. Syahrul, M. Syafwan, A. Nazra, H. Susanto, N. Putri, and D. Sulistiowati. The analytical stability of pt-symmetry multi dimer. Journal of Physics: Conf. Series 1317 012009 (2019)."
  },
  {
    "id": "2019-turing-patterns-of-non-linear-s-i-model-on-random-and-real-",
    "title": "Turing Patterns of Non-linear S-I Model on Random and Real Structure Networks with Diarrhea Data",
    "authors": "P.S. Putra, H. Susanto, and N. Nuraini",
    "year": 2019,
    "type": "article",
    "venue": "Scientific Reports 9, 8892 (2019)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/s41598-019-45069-3.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "P.S. Putra, H. Susanto, and N. Nuraini. Turing Patterns of Non-linear S-I Model on Random and Real Structure Networks with Diarrhea Data. Scientific Reports 9, 8892 (2019)"
  },
  {
    "id": "2019-variational-approximations-of-soliton-dynamics-in-the-ablow",
    "title": "Variational approximations of soliton dynamics in the Ablowitz-Musslimani nonlinear Schrödinger equation",
    "authors": "R. Rusin, R. Kusdiantara, and H. Susanto",
    "year": 2019,
    "type": "article",
    "venue": "Physics Letters A 383, 2039-2045 (2019)",
    "links": [
      {
        "label": "PDF",
        "url": "papers/Variational-approximations.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Rusin, R. Kusdiantara, and H. Susanto. Variational approximations of soliton dynamics in the Ablowitz-Musslimani nonlinear Schrödinger equation. Physics Letters A 383, 2039-2045 (2019)"
  },
  {
    "id": "2018-algebraic-expressions-for-the-polarisation-response-of-spin",
    "title": "Algebraic expressions for the polarisation response of spin-VCSELs",
    "authors": "M.J. Adams, N. Li, B.R. Cemlyn, H. Susanto, and I.D. Henning",
    "year": 2018,
    "type": "article",
    "venue": "Semicond. Sci. Technol. 33, 064002-7 (2018).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/Adams_2018_Semicond._Sci._Technol._33_064002.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M.J. Adams, N. Li, B.R. Cemlyn, H. Susanto, and I.D. Henning. Algebraic expressions for the polarisation response of spin-VCSELs. Semicond. Sci. Technol. 33, 064002-7 (2018)."
  },
  {
    "id": "2018-gain-loss-driven-travelling-waves-in-pt-symmetric-nonlinear",
    "title": "Gain-loss-driven travelling waves in PT-symmetric nonlinear metamaterials",
    "authors": "M. Agaoglou, M. Feckan, M. Pospisil, V.M. Rothos, and H. Susanto",
    "year": 2018,
    "type": "article",
    "venue": "Wave Motion 76, 9-18 (2018).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0165212517301282-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Agaoglou, M. Feckan, M. Pospisil, V.M. Rothos, and H. Susanto. Gain-loss-driven travelling waves in PT-symmetric nonlinear metamaterials. Wave Motion 76, 9-18 (2018)."
  },
  {
    "id": "2018-injection-locking-of-two-laterally-coupled-semiconductor-la",
    "title": "Injection locking of two laterally-coupled semiconductor laser arrays",
    "authors": "N. Li, H. Susanto, B. Cemlyn, I. Henning, and M. Adams",
    "year": 2018,
    "type": "chapter",
    "venue": "Proceedings Volume 10682, Semiconductor Lasers and Laser Dynamics VIII; 106820Z (2018).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/SPIE_injection locking_106820Z.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "N. Li, H. Susanto, B. Cemlyn, I. Henning, and M. Adams. Injection locking of two laterally-coupled semiconductor laser arrays. Proceedings Volume 10682, Semiconductor Lasers and Laser Dynamics VIII; 106820Z (2018)."
  },
  {
    "id": "2018-locking-bandwidth-of-two-laterally-coupled-semiconductor-la",
    "title": "Locking bandwidth of two laterally-coupled semiconductor lasers subject to optical injection",
    "authors": "N. Li, H. Susanto, B.R. Cemlyn, I.D. Henning, and M.J. Adams",
    "year": 2018,
    "type": "article",
    "venue": "Scientific Reports 8, 109 (2018).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/s41598-017-18379-7.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "N. Li, H. Susanto, B.R. Cemlyn, I.D. Henning, and M.J. Adams. Locking bandwidth of two laterally-coupled semiconductor lasers subject to optical injection. Scientific Reports 8, 109 (2018)."
  },
  {
    "id": "2018-mapping-bifurcation-structure-and-parameter-dependence-in-q",
    "title": "Mapping bifurcation structure and parameter dependence in quantum dot spin-VCSELs",
    "authors": "dependence in quantum dot spin-VCSELs",
    "year": 2018,
    "type": "article",
    "venue": "N. Li, H. Susanto, B.R. Cemlyn, I.D. Henning, and M.J. Adams Opt. Express 26 (11), 14636-14649 (2018).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/oe-26-11-14636.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "dependence in quantum dot spin-VCSELs. Mapping bifurcation structure and parameter dependence in quantum dot spin-VCSELs. N. Li, H. Susanto, B.R. Cemlyn, I.D. Henning, and M.J. Adams Opt. Express 26 (11), 14636-14649 (2018)."
  },
  {
    "id": "2018-modulation-properties-of-solitary-and-optically-injected-ph",
    "title": "Modulation properties of solitary and optically injected phased-array semiconductor lasers",
    "authors": "N. Li, H. Susanto, B.R. Cemlyn, I.D. Henning, and M.J. Adams",
    "year": 2018,
    "type": "article",
    "venue": "Photonics Research 6 (9), 908-917 (2018).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/prj-6-9-908.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "N. Li, H. Susanto, B.R. Cemlyn, I.D. Henning, and M.J. Adams. Modulation properties of solitary and optically injected phased-array semiconductor lasers. Photonics Research 6 (9), 908-917 (2018)."
  },
  {
    "id": "2018-nonlinear-dynamics-of-solitary-and-optically-injected-two-e",
    "title": "Nonlinear dynamics of solitary and optically injected two-element laser arrays with four different waveguide structures: a numerical study",
    "authors": "N. Li, H. Susanto, B.R. Cemlyn, I.D. Henning, and M.J. Adams",
    "year": 2018,
    "type": "article",
    "venue": "Opt. Express 26, 4751-4765 (2018).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/oe-26-4-4751.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "N. Li, H. Susanto, B.R. Cemlyn, I.D. Henning, and M.J. Adams. Nonlinear dynamics of solitary and optically injected two-element laser arrays with four different waveguide structures: a numerical study. Opt. Express 26, 4751-4765 (2018)."
  },
  {
    "id": "2018-nonlocal-reductions-of-the-ablowitz-ladik-equation",
    "title": "Nonlocal reductions of the Ablowitz-Ladik equation",
    "authors": "G. G. Grahovski, A. J. Mohammed, and H. Susanto",
    "year": 2018,
    "type": "article",
    "venue": "Theoretical and Mathematical Physics 197 (1), 1412-1429 (2018). [Russian version: PDF ]",
    "links": [
      {
        "label": "PDF",
        "url": "papers/TAMP1412.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "G. G. Grahovski, A. J. Mohammed, and H. Susanto. Nonlocal reductions of the Ablowitz-Ladik equation. Theoretical and Mathematical Physics 197 (1), 1412-1429 (2018). [Russian version: PDF ]"
  },
  {
    "id": "2018-nonlocal-reductions-of-the-multicomponent-nonlinear-schrodi",
    "title": "Nonlocal reductions of the multicomponent nonlinear Schrödinger equation on symmetric spaces",
    "authors": "G. G. Grahovski, J. I. Mustafa, and H. Susanto",
    "year": 2018,
    "type": "article",
    "venue": "Theoretical and Mathematical Physics 197 (1), 1430-1450 (2018). [Russian version: PDF ]",
    "links": [
      {
        "label": "PDF",
        "url": "papers/TAMP1430.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "G. G. Grahovski, J. I. Mustafa, and H. Susanto. Nonlocal reductions of the multicomponent nonlinear Schrödinger equation on symmetric spaces. Theoretical and Mathematical Physics 197 (1), 1430-1450 (2018). [Russian version: PDF ]"
  },
  {
    "id": "2018-snakes-and-ghosts-in-a-parity-time-symmetric-chain-of-dimer",
    "title": "Snakes and ghosts in a parity-time-symmetric chain of dimers",
    "authors": "H. Susanto, R. Kusdiantara, N. Li, O. B. Kirikchi, D. Adzkiya, E. R. M. Putri, and T. Asfihani",
    "year": 2018,
    "type": "article",
    "venue": "Physical Review E 97, 062204 (2018).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/10.1103@PhysRevE.97.062204.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, R. Kusdiantara, N. Li, O. B. Kirikchi, D. Adzkiya, E. R. M. Putri, and T. Asfihani. Snakes and ghosts in a parity-time-symmetric chain of dimers. Physical Review E 97, 062204 (2018)."
  },
  {
    "id": "2018-solitons-in-a-chain-of-charge-parity-symmetric-dimers",
    "title": "Solitons in a chain of charge-parity-symmetric dimers",
    "authors": "O. B. Kirikchi, B.A. Malomed, N. Karjanto, R. Kusdiantara, and H. Susanto",
    "year": 2018,
    "type": "article",
    "venue": "Physical Review A 98 (6), 063841 (2018).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevA.98.063841.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "O. B. Kirikchi, B.A. Malomed, N. Karjanto, R. Kusdiantara, and H. Susanto. Solitons in a chain of charge-parity-symmetric dimers. Physical Review A 98 (6), 063841 (2018)."
  },
  {
    "id": "2018-the-stationary-sine-gordon-equation-on-metric-graphs-exact-",
    "title": "The stationary sine-Gordon equation on metric graphs: Exact analytical solutions for simple topologies",
    "authors": "K. Sabirov, S. Rakhmonov, D. Matrasulov, and H. Susanto",
    "year": 2018,
    "type": "article",
    "venue": "Physics Letters A 382, 1092-1099 (2018).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/10.1016@j.physleta.2017.12.057.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "K. Sabirov, S. Rakhmonov, D. Matrasulov, and H. Susanto. The stationary sine-Gordon equation on metric graphs: Exact analytical solutions for simple topologies. Physics Letters A 382, 1092-1099 (2018)."
  },
  {
    "id": "2018-variational-approximations-using-gaussian-ansatz-false-inst",
    "title": "Variational approximations using Gaussian ansatz, false instability, and its remedy in nonlinear Schrödinger lattices",
    "authors": "R. Rusin, R. Kusdiantara, and H. Susanto",
    "year": 2018,
    "type": "article",
    "venue": "Journal of Physics A: Mathematical and Theoretical 51 (47), 475202 (2018).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/10.1088@1751-8121@aae4be.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Rusin, R. Kusdiantara, and H. Susanto. Variational approximations using Gaussian ansatz, false instability, and its remedy in nonlinear Schrödinger lattices. Journal of Physics A: Mathematical and Theoretical 51 (47), 475202 (2018)."
  },
  {
    "id": "2017-band-gaps-in-long-josesphon-junctions-with-periodic-phase-s",
    "title": "Band-gaps in long Josesphon junctions with periodic phase-shifts",
    "authors": "S. Ahmad, H. Susanto, and J. Wattis",
    "year": 2017,
    "type": "article",
    "venue": "Physics Letters A 381, 1181-1191 (2017).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S037596011630860X-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "S. Ahmad, H. Susanto, and J. Wattis. Band-gaps in long Josesphon junctions with periodic phase-shifts. Physics Letters A 381, 1181-1191 (2017)."
  },
  {
    "id": "2017-bifurcation-of-travelling-waves-in-implicit-nonlinear-latti",
    "title": "Bifurcation of Travelling Waves in Implicit Nonlinear Lattices: Applications in metamaterials",
    "authors": "M. Feckan, M. Pospisil, and H. Susanto",
    "year": 2017,
    "type": "article",
    "venue": "Applicable Analysis 96, 578-589 (2017).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/fekan2016.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Feckan, M. Pospisil, and H. Susanto. Bifurcation of Travelling Waves in Implicit Nonlinear Lattices: Applications in metamaterials. Applicable Analysis 96, 578-589 (2017)."
  },
  {
    "id": "2017-black-holes-will-break-up-solitons-and-white-holes-may-dest",
    "title": "Black holes will break up solitons and white holes may destroy them",
    "authors": "F.T. Akbar, B.E. Gunara, and H. Susanto",
    "year": 2017,
    "type": "article",
    "venue": "Physcs Letters A 381, 1879-1882 (2017).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0375960116308593-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "F.T. Akbar, B.E. Gunara, and H. Susanto. Black holes will break up solitons and white holes may destroy them. Physcs Letters A 381, 1879-1882 (2017)."
  },
  {
    "id": "2017-effects-of-detuning-gain-guiding-and-index-antiguiding-on-t",
    "title": "Effects of detuning, gain-guiding and index antiguiding on the dynamics of two laterally coupled semiconductor lasers",
    "authors": "M.J. Adams, N. Li, B.R. Cemlyn, H. Susanto, and I. D. Henning",
    "year": 2017,
    "type": "article",
    "venue": "Physical Review A 95, 053869-15 (2017).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevA.95.053869.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M.J. Adams, N. Li, B.R. Cemlyn, H. Susanto, and I. D. Henning. Effects of detuning, gain-guiding and index antiguiding on the dynamics of two laterally coupled semiconductor lasers. Physical Review A 95, 053869-15 (2017)."
  },
  {
    "id": "2017-high-frequency-continuous-birefringence-induced-oscillation",
    "title": "High frequency continuous birefringence-induced oscillations in spin-polarized vertical-cavity surface-emitting lasers",
    "authors": "M. S. Torre, H. Susanto, N. Li, K. Schires, M. F. Salvide, I. D. Henning, M. J. Adams, and A. Hurtado",
    "year": 2017,
    "type": "article",
    "venue": "Optics Letters 42, 1628-1631 (2017).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/ol-42-8-1628.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. S. Torre, H. Susanto, N. Li, K. Schires, M. F. Salvide, I. D. Henning, M. J. Adams, and A. Hurtado. High frequency continuous birefringence-induced oscillations in spin-polarized vertical-cavity surface-emitting lasers. Optics Letters 42, 1628-1631 (2017)."
  },
  {
    "id": "2017-homoclinic-chaos-in-coupled-squids",
    "title": "Homoclinic chaos in coupled SQUIDs",
    "authors": "M Agaoglou, V M Rothos and H Susanto",
    "year": 2017,
    "type": "article",
    "venue": "Chaos, Solitons & Fractals 99, 133-140 (2017).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/10.1016@j.chaos.2017.04.003.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M Agaoglou, V M Rothos and H Susanto. Homoclinic chaos in coupled SQUIDs. Chaos, Solitons & Fractals 99, 133-140 (2017)."
  },
  {
    "id": "2017-homoclinic-snaking-in-the-discrete-swift-hohenberg-equation",
    "title": "Homoclinic snaking in the discrete Swift-Hohenberg equation",
    "authors": "R. Kusdiantara and H. Susanto",
    "year": 2017,
    "type": "article",
    "venue": "Physical Review E 96, 062214 (2017).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/10.1103@PhysRevE.96.062214.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Kusdiantara and H. Susanto. Homoclinic snaking in the discrete Swift-Hohenberg equation. Physical Review E 96, 062214 (2017)."
  },
  {
    "id": "2017-quantum-dot-spin-vecsels-polarization-switching-and-periodi",
    "title": "Quantum dot spin-V(E)CSELs: polarization switching and periodic oscillations",
    "authors": "N. Li, D. Alexandropoulos, H. Susanto, I. D. Henning, and M.J. Adams",
    "year": 2017,
    "type": "chapter",
    "venue": "Proc. SPIE 10357, Spintronics X, 103572G (2017/09/06).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/QD spin_V(E)CSEL.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "N. Li, D. Alexandropoulos, H. Susanto, I. D. Henning, and M.J. Adams. Quantum dot spin-V(E)CSELs: polarization switching and periodic oscillations. Proc. SPIE 10357, Spintronics X, 103572G (2017/09/06)."
  },
  {
    "id": "2017-secure-communication-systems-based-on-chaos-in-optically-pu",
    "title": "Secure communication systems based on chaos in optically pumped spin-VCSELs",
    "authors": "N. Li, H. Susanto, B.R. Cemlyn, I.D. Henning, and M.J. Adams",
    "year": 2017,
    "type": "article",
    "venue": "Optics Letters 42, 3494-3497 (2017).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/ol-42-17-3494.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "N. Li, H. Susanto, B.R. Cemlyn, I.D. Henning, and M.J. Adams. Secure communication systems based on chaos in optically pumped spin-VCSELs. Optics Letters 42, 3494-3497 (2017)."
  },
  {
    "id": "2017-stability-and-bifurcation-analysis-of-spin-polarized-vertic",
    "title": "Stability and bifurcation analysis of spin-polarized vertical-cavity surface-emitting lasers",
    "authors": "N. Li, H. Susanto, B.R. Cemlyn, I.D. Henning, and M.J. Adams",
    "year": 2017,
    "type": "article",
    "venue": "Phys. Rev. A 96, 013840 (2017).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/10.1103@PhysRevA.96.013840.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "N. Li, H. Susanto, B.R. Cemlyn, I.D. Henning, and M.J. Adams. Stability and bifurcation analysis of spin-polarized vertical-cavity surface-emitting lasers. Phys. Rev. A 96, 013840 (2017)."
  },
  {
    "id": "2017-theory-and-numerical-modelling-of-parity-time-symmetric-str",
    "title": "Theory and Numerical Modelling of Parity-Time Symmetric Structures in Photonics - Part I: Introduction and Grating Structures in One Dimension",
    "authors": "S. Phang, T.M. Benson, H. Susanto, S.C. Creagh, G. Gradoni, P.D. Sewell, and A. Vukovic",
    "year": 2017,
    "type": "chapter",
    "venue": "In: Agrawal A., Benson T., De La Rue R., Wurtz G. (eds) Recent Trends in Computational Photonics (Springer Series in Optical Sciences, vol 204. Springer, Cham, 2017).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/10.1007@978-3-319-55438-96.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "S. Phang, T.M. Benson, H. Susanto, S.C. Creagh, G. Gradoni, P.D. Sewell, and A. Vukovic. Theory and Numerical Modelling of Parity-Time Symmetric Structures in Photonics - Part I: Introduction and Grating Structures in One Dimension. In: Agrawal A., Benson T., De La Rue R., Wurtz G. (eds) Recent Trends in Computational Photonics (Springer Series in Optical Sciences, vol 204. Springer, Cham, 2017)."
  },
  {
    "id": "2016-bright-solitons-in-a-pt-symmetric-chain-of-dimers",
    "title": "Bright solitons in a PT-symmetric chain of dimers",
    "authors": "O B Kirikchi, A A Bachtiar and H Susanto",
    "year": 2016,
    "type": "article",
    "venue": "Advances in Mathematical Physics 2016, 9514230 (2016).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/9514230.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "O B Kirikchi, A A Bachtiar and H Susanto. Bright solitons in a PT-symmetric chain of dimers. Advances in Mathematical Physics 2016, 9514230 (2016)."
  },
  {
    "id": "2016-intrinsic-localized-modes-in-coupled-dnls-equations-from-th",
    "title": "Intrinsic Localized Modes in Coupled DNLS Equations From the Anti-Continuum Limit",
    "authors": "K. Li, P.G. Kevrekidis, H. Susanto, and V. Rothos",
    "year": 2016,
    "type": "chapter",
    "venue": "Math. Comput. Simulat. 127, 151-165 (2016).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0378475412002807-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "K. Li, P.G. Kevrekidis, H. Susanto, and V. Rothos. Intrinsic Localized Modes in Coupled DNLS Equations From the Anti-Continuum Limit. Math. Comput. Simulat. 127, 151-165 (2016)."
  },
  {
    "id": "2016-stability-analysis-of-quantum-dot-spin-vcsels",
    "title": "Stability analysis of quantum-dot spin-VCSELs",
    "authors": "N. Li, D. Alexandropoulos, H. Susanto, I. Henning, M. Adams",
    "year": 2016,
    "type": "article",
    "venue": "Electronics 5, 83 (2016).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/electronics-05-00083.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "N. Li, D. Alexandropoulos, H. Susanto, I. Henning, M. Adams. Stability analysis of quantum-dot spin-VCSELs. Electronics 5, 83 (2016)."
  },
  {
    "id": "2016-superfluid-flow-past-an-obstacle-in-annular-bose-einstein-c",
    "title": "Superfluid flow past an obstacle in annular Bose--Einstein condensates",
    "authors": "M. Syafwan, P. Kevrekidis, A. Paris-Mandoki, I. Lesanovsky, P. Krueger, L. Hackermueller and H. Susanto",
    "year": 2016,
    "type": "article",
    "venue": "J. Phys. B: At. Mol. Opt. Phys. 49, 235301 (2016).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/10.1088@0953-4075@49@23@235301.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Syafwan, P. Kevrekidis, A. Paris-Mandoki, I. Lesanovsky, P. Krueger, L. Hackermueller and H. Susanto. Superfluid flow past an obstacle in annular Bose--Einstein condensates. J. Phys. B: At. Mol. Opt. Phys. 49, 235301 (2016)."
  },
  {
    "id": "2016-travelling-waves-in-nonlinear-magneto-inductive-lattices",
    "title": "Travelling Waves in Nonlinear Magneto-inductive Lattices",
    "authors": "M. Agaoglou, M. Feckan, M. Pospisil, V.M. Rothos, and H. Susanto",
    "year": 2016,
    "type": "article",
    "venue": "Journal of Differential Equations 260, 1717-1746 (2016).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0022039615005112-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Agaoglou, M. Feckan, M. Pospisil, V.M. Rothos, and H. Susanto. Travelling Waves in Nonlinear Magneto-inductive Lattices. Journal of Differential Equations 260, 1717-1746 (2016)."
  },
  {
    "id": "2016-variational-approximations-of-soliton-solutions-in-the-nonl",
    "title": "Variational approximations of soliton solutions in the nonlocal discrete nonlinear Schrödinger equation",
    "authors": "(in Indonesian)",
    "year": 2016,
    "type": "chapter",
    "venue": "G. Putra, M. Syafwan, and H. Susanto Jurnal Matematika UNAND, 5(3), 40-46 (2016).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/188-374-1-SM.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "(in Indonesian). Variational approximations of soliton solutions in the nonlocal discrete nonlinear Schrödinger equation. G. Putra, M. Syafwan, and H. Susanto Jurnal Matematika UNAND, 5(3), 40-46 (2016)."
  },
  {
    "id": "2015-a-versatile-all-optical-parity-time-signal-processing-devic",
    "title": "A Versatile all-Optical Parity-Time Signal Processing Device using a Bragg Grating Induced using Positive and Negative Kerr-Nonlinearity",
    "authors": "S. Phang, A. Vukovic, H. Susanto, T.M. Benson, S. Creagh, and P. Sewell",
    "year": 2015,
    "type": "article",
    "venue": "Optical and Quantum Electronics 47, 37-47 (2015).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/phang2015.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "S. Phang, A. Vukovic, H. Susanto, T.M. Benson, S. Creagh, and P. Sewell. A Versatile all-Optical Parity-Time Signal Processing Device using a Bragg Grating Induced using Positive and Negative Kerr-Nonlinearity. Optical and Quantum Electronics 47, 37-47 (2015)."
  },
  {
    "id": "2015-decay-of-bound-states-in-a-sine-gordon-equation-with-double",
    "title": "Decay of bound states in a sine-Gordon equation with double well potentials",
    "authors": "A. Ali, H. Susanto, and J.A.D. Wattis,",
    "year": 2015,
    "type": "article",
    "venue": "J. Math. Phys. 56, 051502 (2015).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1.4917284.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "A. Ali, H. Susanto, and J.A.D. Wattis,. Decay of bound states in a sine-Gordon equation with double well potentials. J. Math. Phys. 56, 051502 (2015)."
  },
  {
    "id": "2015-dynamics-of-generalized-pt-symmetric-dimers-with-time-perio",
    "title": "Dynamics of generalized PT-symmetric dimers with time periodic gain-loss",
    "authors": "F. Battelli, J. Diblik, M. Feckan, J. Pickton, M. Pospisil, and H. Susanto",
    "year": 2015,
    "type": "article",
    "venue": "Nonlinear Dynamics 81, 353-371 (2015).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/10.1007_s11071-015-1996-2.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "F. Battelli, J. Diblik, M. Feckan, J. Pickton, M. Pospisil, and H. Susanto. Dynamics of generalized PT-symmetric dimers with time periodic gain-loss. Nonlinear Dynamics 81, 353-371 (2015)."
  },
  {
    "id": "2015-homoclinic-chaos-in-a-pair-of-parametrically-driven-coupled",
    "title": "Homoclinic chaos in a pair of parametrically-driven coupled SQUIDs",
    "authors": "M Agaoglou, V M Rothos and H Susanto",
    "year": 2015,
    "type": "chapter",
    "venue": "J. Phys.: Conf. Ser. 574, 012027 (2015).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1742-6596_574_1_012027.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M Agaoglou, V M Rothos and H Susanto. Homoclinic chaos in a pair of parametrically-driven coupled SQUIDs. J. Phys.: Conf. Ser. 574, 012027 (2015)."
  },
  {
    "id": "2015-interactions-of-bright-and-dark-solitons-with-localized-pt-",
    "title": "Interactions of bright and dark solitons with localized PT-symmetric potentials",
    "authors": "N. Karjanto, W. Hanif, B. A. Malomed, and H. Susanto",
    "year": 2015,
    "type": "article",
    "venue": "Chaos 25, 023112 (2015).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1.4907556.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "N. Karjanto, W. Hanif, B. A. Malomed, and H. Susanto. Interactions of bright and dark solitons with localized PT-symmetric potentials. Chaos 25, 023112 (2015)."
  },
  {
    "id": "2015-spin-flip-model-of-optically-pumped-vertical-cavity-surface",
    "title": "Spin-flip model of optically pumped vertical-cavity surface-emitting lasers: asymptotic analysis, numerics, and experiments",
    "authors": "H. Susanto, K. Schires, M.J. Adams, and I.D. Henning",
    "year": 2015,
    "type": "article",
    "venue": "Phys. Rev. A 92, 063838 (2015).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevA.92.063838.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, K. Schires, M.J. Adams, and I.D. Henning. Spin-flip model of optically pumped vertical-cavity surface-emitting lasers: asymptotic analysis, numerics, and experiments. Phys. Rev. A 92, 063838 (2015)."
  },
  {
    "id": "2014-an-instability-criterion-for-nonlinear-standing-waves-on-no",
    "title": "An instability criterion for nonlinear standing waves on nonzero backgrounds",
    "authors": "R.K. Jackson, R. Marangell, and H. Susanto",
    "year": 2014,
    "type": "article",
    "venue": "J. Nonlinear Sci. 24, 1177-1196 (2014).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/10.1007_s00332-014-9215-8.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R.K. Jackson, R. Marangell, and H. Susanto. An instability criterion for nonlinear standing waves on nonzero backgrounds. J. Nonlinear Sci. 24, 1177-1196 (2014)."
  },
  {
    "id": "2014-bifurcation-results-for-travelling-waves-in-nonlinear-magne",
    "title": "Bifurcation results for travelling waves in nonlinear magnetic metamaterials",
    "authors": "M. Agaoglou, V.M. Rothos, H. Susanto, G.P. Veldes and D.J. Frantzeskakis,",
    "year": 2014,
    "type": "article",
    "venue": "Int. J. Bifurcation Chaos 24, 1450147-1450153 (2014).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/s0218127414501478.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Agaoglou, V.M. Rothos, H. Susanto, G.P. Veldes and D.J. Frantzeskakis,. Bifurcation results for travelling waves in nonlinear magnetic metamaterials. Int. J. Bifurcation Chaos 24, 1450147-1450153 (2014)."
  },
  {
    "id": "2014-equilibrium-states-and-chaos-in-an-oscillating-double-well-",
    "title": "Equilibrium states and chaos in an oscillating double-well potential",
    "authors": "H. Jiang, H. Susanto, T.M. Benson and K.A. Cliffe",
    "year": 2014,
    "type": "article",
    "venue": "Phys. Rev. A 89, 013828-11 (2014). Selected in the journal Kaleidoscope",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevA.89.013828.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Jiang, H. Susanto, T.M. Benson and K.A. Cliffe. Equilibrium states and chaos in an oscillating double-well potential. Phys. Rev. A 89, 013828-11 (2014). Selected in the journal Kaleidoscope"
  },
  {
    "id": "2014-impact-of-dispersive-and-saturable-gainloss-on-bistability-",
    "title": "Impact of Dispersive and Saturable Gain/Loss on Bistability of Nonlinear Parity-Time Bragg Gratings",
    "authors": "S. Phang, A. Vukovic, H. Susanto, T.M. Benson, and P. Sewell",
    "year": 2014,
    "type": "article",
    "venue": "Optics Letters 39, 2603-2606 (2014).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/ol-39-9-2603.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "S. Phang, A. Vukovic, H. Susanto, T.M. Benson, and P. Sewell. Impact of Dispersive and Saturable Gain/Loss on Bistability of Nonlinear Parity-Time Bragg Gratings. Optics Letters 39, 2603-2606 (2014)."
  },
  {
    "id": "2014-modelling-of-dispersive-pt-symmetric-bragg-grating",
    "title": "Modelling of Dispersive PT-Symmetric Bragg Grating",
    "authors": "S. Phang, A. Vukovic, H. Susanto, T.M. Benson, and P. Sewell",
    "year": 2014,
    "type": "chapter",
    "venue": "9th IET International Conference on Computation in Electromagnetics (CEM 2014) (Institution of Engineering and Technology, 2014), London, UK page 5.04-5.04.",
    "links": [
      {
        "label": "PDF",
        "url": "papers/CEM 2014 paper - SP_AV_TB.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "S. Phang, A. Vukovic, H. Susanto, T.M. Benson, and P. Sewell. Modelling of Dispersive PT-Symmetric Bragg Grating. 9th IET International Conference on Computation in Electromagnetics (CEM 2014) (Institution of Engineering and Technology, 2014), London, UK page 5.04-5.04."
  },
  {
    "id": "2014-practical-limitation-on-operation-of-nonlinear-parity-time-",
    "title": "Practical limitation on operation of nonlinear parity-time Bragg gratings",
    "authors": "S. Phang, A. Vukovic, H. Susanto, T.M. Benson, and P. Sewell",
    "year": 2014,
    "type": "chapter",
    "venue": "META14, the 5th International Conference on Metamaterials, Photonic Crystals and Plasmonics, 20-23 May 2014, Nanyang Technological University, Singapore, page 270-275.",
    "links": [
      {
        "label": "PDF",
        "url": "papers/meta14 full paper_SPxx_AVxx_SP_AV_SP_TMB.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "S. Phang, A. Vukovic, H. Susanto, T.M. Benson, and P. Sewell. Practical limitation on operation of nonlinear parity-time Bragg gratings. META14, the 5th International Conference on Metamaterials, Photonic Crystals and Plasmonics, 20-23 May 2014, Nanyang Technological University, Singapore, page 270-275."
  },
  {
    "id": "2014-travelling-waves-in-nonlinear-magnetic-metamaterials",
    "title": "Travelling waves in nonlinear magnetic metamaterials",
    "authors": "J. Diblik, M. Feckan, M. Pospisil, V.M. Rothos, and H. Susanto",
    "year": 2014,
    "type": "chapter",
    "venue": "in R. Carretero, J. Cuevas, D. Frantzeskakis, N. Karachalios, P.G. Kevrekidis, and F. Palmero (Eds), Localized Excitations in Nonlinear Complex Systems, Nonlinear Systems and Complexity Volume 7, 335-358 (Springer International Publishing, Switzerland, 2014).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/chp253A10.1007252F978-3-319-02057-0_17.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "J. Diblik, M. Feckan, M. Pospisil, V.M. Rothos, and H. Susanto. Travelling waves in nonlinear magnetic metamaterials. in R. Carretero, J. Cuevas, D. Frantzeskakis, N. Karachalios, P.G. Kevrekidis, and F. Palmero (Eds), Localized Excitations in Nonlinear Complex Systems, Nonlinear Systems and Complexity Volume 7, 335-358 (Springer International Publishing, Switzerland, 2014)."
  },
  {
    "id": "2013-josephson-tunneling-of-excited-states-in-a-double-well-pote",
    "title": "Josephson tunneling of excited states in a double-well potential",
    "authors": "H. Susanto and J. Cuevas",
    "year": 2013,
    "type": "chapter",
    "venue": "in B. Malomed (Ed), Spontaneous Symmetry Breaking, Self-Trapping, and Josephson Oscillations, Progress in Optical Science and Photonics Volume 1, 583-599 (Springer-Verlag, Berlin Heidelberg, 2013).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/218279_1_En_11_Chapter_OnlinePDF.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and J. Cuevas. Josephson tunneling of excited states in a double-well potential. in B. Malomed (Ed), Spontaneous Symmetry Breaking, Self-Trapping, and Josephson Oscillations, Progress in Optical Science and Photonics Volume 1, 583-599 (Springer-Verlag, Berlin Heidelberg, 2013)."
  },
  {
    "id": "2013-multiple-fluxon-analogues-and-dark-solitons-in-linearly-cou",
    "title": "Multiple fluxon analogues and dark solitons in linearly coupled Bose-Einstein condensates",
    "authors": "M.I. Qadir, H. Susanto, and P.C. Matthews",
    "year": 2013,
    "type": "chapter",
    "venue": "in B. Malomed (Ed), Spontaneous Symmetry Breaking, Self-Trapping, and Josephson Oscillations, Progress in Optical Science and Photonics Volume 1, 485-508 (Springer-Verlag, Berlin Heidelberg, 2013).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/218279_1_En_18_Chapter_OnlinePDF.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M.I. Qadir, H. Susanto, and P.C. Matthews. Multiple fluxon analogues and dark solitons in linearly coupled Bose-Einstein condensates. in B. Malomed (Ed), Spontaneous Symmetry Breaking, Self-Trapping, and Josephson Oscillations, Progress in Optical Science and Photonics Volume 1, 485-508 (Springer-Verlag, Berlin Heidelberg, 2013)."
  },
  {
    "id": "2013-periodic-travelling-waves-of-forced-fpu-lattices",
    "title": "Periodic travelling waves of forced FPU lattices",
    "authors": "M. Feckan, M. Pospisil, V.M. Rothos, and H. Susanto",
    "year": 2013,
    "type": "article",
    "venue": "J. Dyn. Differ. Equ. 25, 795-820 (2013).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/10.1007_s10884-013-9316-3.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Feckan, M. Pospisil, V.M. Rothos, and H. Susanto. Periodic travelling waves of forced FPU lattices. J. Dyn. Differ. Equ. 25, 795-820 (2013)."
  },
  {
    "id": "2013-rapidly-oscillating-ac-driven-long-josephson-junctions-with",
    "title": "Rapidly oscillating ac-driven long Josephson junctions with phase-shifts",
    "authors": "A. Ali, H. Susanto, and J.A. Wattis",
    "year": 2013,
    "type": "article",
    "venue": "Physica D 246, 15-22 (2013).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0167278912003065-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "A. Ali, H. Susanto, and J.A. Wattis. Rapidly oscillating ac-driven long Josephson junctions with phase-shifts. Physica D 246, 15-22 (2013)."
  },
  {
    "id": "2013-solitons-in-a-parametrically-driven-damped-discrete-nonline",
    "title": "Solitons in a parametrically driven damped discrete nonlinear Schrödinger equation",
    "authors": "M. Syafwan, H. Susanto, and S. M. Cox",
    "year": 2013,
    "type": "chapter",
    "venue": "in B. Malomed (Ed), Spontaneous Symmetry Breaking, Self-Trapping, and Josephson Oscillations, Progress in Optical Science and Photonics Volume 1, 601-638 (Springer-Verlag, Berlin Heidelberg, 2013).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/218279_1_En_12_Chapter_OnlinePDF.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Syafwan, H. Susanto, and S. M. Cox. Solitons in a parametrically driven damped discrete nonlinear Schrödinger equation. in B. Malomed (Ed), Spontaneous Symmetry Breaking, Self-Trapping, and Josephson Oscillations, Progress in Optical Science and Photonics Volume 1, 601-638 (Springer-Verlag, Berlin Heidelberg, 2013)."
  },
  {
    "id": "2013-stability-of-stationary-fronts-in-a-non-linear-wave-equatio",
    "title": "Stability of stationary fronts in a non-linear wave equation with spatial inhomogeneity",
    "authors": "C.J.K. Knight, G. Derks, A. Doelman, and H. Susanto",
    "year": 2013,
    "type": "article",
    "venue": "J. Differ. Equations. 254, 408-468 (2013).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1-s2.0-S0022039612003154-main.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "C.J.K. Knight, G. Derks, A. Doelman, and H. Susanto. Stability of stationary fronts in a non-linear wave equation with spatial inhomogeneity. J. Differ. Equations. 254, 408-468 (2013)."
  },
  {
    "id": "2013-the-integrability-of-pt-symmetric-dimers",
    "title": "The integrability of PT-symmetric dimers",
    "authors": "J. Pickton and H. Susanto",
    "year": 2013,
    "type": "article",
    "venue": "Phys. Rev. A 88, 063840 (2013).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/e063840.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "J. Pickton and H. Susanto. The integrability of PT-symmetric dimers. Phys. Rev. A 88, 063840 (2013)."
  },
  {
    "id": "2013-thresholdless-discrete-surface-solitons-and-stability-switc",
    "title": "Thresholdless discrete surface solitons and stability switchings in periodically curved waveguides",
    "authors": "H. Jiang, H. Susanto, T.M. Benson and K.A. Cliffe",
    "year": 2013,
    "type": "article",
    "venue": "Opt. Letts. 38, 1921-1923 (2013).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/ol-38-11-1921.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Jiang, H. Susanto, T.M. Benson and K.A. Cliffe. Thresholdless discrete surface solitons and stability switchings in periodically curved waveguides. Opt. Letts. 38, 1921-1923 (2013)."
  },
  {
    "id": "2013-time-domain-modeling-of-all-optical-switch-based-on-pt-symm",
    "title": "Time Domain Modeling of All-Optical Switch based on PT-Symmetric Bragg Grating",
    "authors": "S. Phang, A. Vukovic, H. Susanto, T.M. Benson, and P. Sewell",
    "year": 2013,
    "type": "chapter",
    "venue": "Proceedings of the 29th International Review of Progress in Applied Computational Electromagnetics (ACES 2013) (Applied Computational Electromagnetic Society, 2013), page 693-698.",
    "links": [
      {
        "label": "PDF",
        "url": "papers/ACES_Conf_Paper_SP_AV_TB-030113.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "S. Phang, A. Vukovic, H. Susanto, T.M. Benson, and P. Sewell. Time Domain Modeling of All-Optical Switch based on PT-Symmetric Bragg Grating. Proceedings of the 29th International Review of Progress in Applied Computational Electromagnetics (ACES 2013) (Applied Computational Electromagnetic Society, 2013), page 693-698."
  },
  {
    "id": "2013-ultrafast-optical-switching-using-pt-symmetric-bragg-gratin",
    "title": "Ultrafast Optical Switching using PT-Symmetric Bragg Gratings",
    "authors": "S. Phang, A. Vukovic, H. Susanto, T.M. Benson, and P. Sewell",
    "year": 2013,
    "type": "article",
    "venue": "J. Opt. Soc. Am. B 30, 2984-2991 (2013).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/josab-30-11-2984.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "S. Phang, A. Vukovic, H. Susanto, T.M. Benson, and P. Sewell. Ultrafast Optical Switching using PT-Symmetric Bragg Gratings. J. Opt. Soc. Am. B 30, 2984-2991 (2013)."
  },
  {
    "id": "2013-variational-approximation-and-the-use-of-collective-coordin",
    "title": "Variational approximation and the use of collective coordinates",
    "authors": "J.H.P. Dawes and H. Susanto",
    "year": 2013,
    "type": "article",
    "venue": "Phys. Rev. E 87, 063202-7 (2013).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/e063202.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "J.H.P. Dawes and H. Susanto. Variational approximation and the use of collective coordinates. Phys. Rev. E 87, 063202-7 (2013)."
  },
  {
    "id": "2012-exploiting-bifurcations-in-waveguide-arrays-for-light-detec",
    "title": "Exploiting bifurcations in waveguide arrays for light detectors",
    "authors": "N. Karjanto and H. Susanto",
    "year": 2012,
    "type": "article",
    "venue": "Phys. Rev. A 85, 045803-3 (2012).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/e045803.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "N. Karjanto and H. Susanto. Exploiting bifurcations in waveguide arrays for light detectors. Phys. Rev. A 85, 045803-3 (2012)."
  },
  {
    "id": "2012-fluxon-analogues-and-dark-solitons-in-linearly-coupled-bose",
    "title": "Fluxon analogues and dark solitons in linearly coupled Bose-Einstein condensates",
    "authors": "M.I. Qadir, H. Susanto, and P.C. Matthews",
    "year": 2012,
    "type": "article",
    "venue": "J. Phys. B: At. Mol. Opt. Phys. 45, 035004 (2012).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/0953-4075_45_3_035004.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M.I. Qadir, H. Susanto, and P.C. Matthews. Fluxon analogues and dark solitons in linearly coupled Bose-Einstein condensates. J. Phys. B: At. Mol. Opt. Phys. 45, 035004 (2012)."
  },
  {
    "id": "2012-pinned-fluxons-in-a-josephson-junction-with-a-finite-length",
    "title": "Pinned fluxons in a Josephson junction with a finite-length inhomogeneity",
    "authors": "G. Derks, A. Doelman, C.J.K. Knight, and H. Susanto",
    "year": 2012,
    "type": "article",
    "venue": "Euro. Jnl of Applied Mathematics 23, 201-244 (2012).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/EJAM.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "G. Derks, A. Doelman, C.J.K. Knight, and H. Susanto. Pinned fluxons in a Josephson junction with a finite-length inhomogeneity. Euro. Jnl of Applied Mathematics 23, 201-244 (2012)."
  },
  {
    "id": "2012-unstable-gap-solitons-in-inhomogeneous-nonlinear-schrodinge",
    "title": "Unstable gap solitons in inhomogeneous nonlinear Schrödinger equations",
    "authors": "R. Marangell, H. Susanto, and C.K.R.T. Jones",
    "year": 2012,
    "type": "article",
    "venue": "J. Differ. Equations. 253, 1191-1205 (2012).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/science9.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Marangell, H. Susanto, and C.K.R.T. Jones. Unstable gap solitons in inhomogeneous nonlinear Schrödinger equations. J. Differ. Equations. 253, 1191-1205 (2012)."
  },
  {
    "id": "2012-variational-approximations-for-traveling-solitons-in-a-disc",
    "title": "Variational approximations for traveling solitons in a discrete nonlinear Schrödinger equation",
    "authors": "discrete nonlinear",
    "year": 2012,
    "type": "article",
    "venue": "Schrödinger equation M. Syafwan, H. Susanto, S.M. Cox, and B. Malomed J. Phys. A: Math. Theor. 45, 075207 (2012).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1751-8121_45_7_075207.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "discrete nonlinear. Variational approximations for traveling solitons in a discrete nonlinear Schrödinger equation. Schrödinger equation M. Syafwan, H. Susanto, S.M. Cox, and B. Malomed J. Phys. A: Math. Theor. 45, 075207 (2012)."
  },
  {
    "id": "2011-josephson-tunneling-of-dark-solitons-in-a-double-well-poten",
    "title": "Josephson tunneling of dark solitons in a double well potential",
    "authors": "H. Susanto, J. Cuevas, and P. Kruger",
    "year": 2011,
    "type": "article",
    "venue": "J. Phys. B: At. Mol. Opt. Phys. 44, 095003 (2011).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/0953-4075_44_9_095003.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, J. Cuevas, and P. Kruger. Josephson tunneling of dark solitons in a double well potential. J. Phys. B: At. Mol. Opt. Phys. 44, 095003 (2011)."
  },
  {
    "id": "2011-localized-modes-in-josephson-junctions-with-phase-shifts",
    "title": "Localized modes in Josephson junctions with phase-shifts",
    "authors": "A. Ali, H. Susanto, and J.A.D. Wattis",
    "year": 2011,
    "type": "article",
    "venue": "SIAM J. Appl. Math. 71, 242-269 (2011).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/SMJMAP.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "A. Ali, H. Susanto, and J.A.D. Wattis. Localized modes in Josephson junctions with phase-shifts. SIAM J. Appl. Math. 71, 242-269 (2011)."
  },
  {
    "id": "2011-symmetry-breaking-coupling-management-and-localized-modes-i",
    "title": "Symmetry breaking, coupling management, and localized modes in dual-core discrete nonlinear-Schrödinger lattices",
    "authors": "H. Susanto, P. G. Kevrekidis, F. Kh. Abdullaev, and B. A. Malomed,",
    "year": 2011,
    "type": "chapter",
    "venue": "J. Comput. Appl. Math. 235 , 3883-3888 (2011).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/CAM8217.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, P. G. Kevrekidis, F. Kh. Abdullaev, and B. A. Malomed,. Symmetry breaking, coupling management, and localized modes in dual-core discrete nonlinear-Schrödinger lattices. J. Comput. Appl. Math. 235 , 3883-3888 (2011)."
  },
  {
    "id": "2011-variational-approximations-to-homoclinic-snaking",
    "title": "Variational approximations to homoclinic snaking",
    "authors": "H. Susanto and P.C. Matthews",
    "year": 2011,
    "type": "article",
    "venue": "Phys. Rev. E 83, 035201(R)-4 (2011).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/e035201.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and P.C. Matthews. Variational approximations to homoclinic snaking. Phys. Rev. E 83, 035201(R)-4 (2011)."
  },
  {
    "id": "2011-variational-approximations-to-homoclinic-snaking-in-continu",
    "title": "Variational approximations to homoclinic snaking in continuous and discrete systems",
    "authors": "P.C. Matthews and H. Susanto",
    "year": 2011,
    "type": "article",
    "venue": "Phys. Rev. E 84, 066207-11 (2011).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevE_84_066207.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "P.C. Matthews and H. Susanto. Variational approximations to homoclinic snaking in continuous and discrete systems. Phys. Rev. E 84, 066207-11 (2011)."
  },
  {
    "id": "2010-discrete-solitons-in-electromechanical-resonators",
    "title": "Discrete solitons in electromechanical resonators",
    "authors": "M. Syafwan, H. Susanto, and S. M. Cox",
    "year": 2010,
    "type": "article",
    "venue": "Phys. Rev. E 81, 026207-14 (2010).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevE.81.026207.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "M. Syafwan, H. Susanto, and S. M. Cox. Discrete solitons in electromechanical resonators. Phys. Rev. E 81, 026207-14 (2010)."
  },
  {
    "id": "2010-existence-and-stability-analysis-of-semifluxons-in-disk-sha",
    "title": "Existence and stability analysis of semifluxons in disk-shaped two-dimensional 0-π Josephson junctions",
    "authors": "S. Ahmad, H. Susanto, J.A.D. Wattis, and E. Goldobin",
    "year": 2010,
    "type": "article",
    "venue": "Phys. Rev. B 82, 174504-15 (2010).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/e174504.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "S. Ahmad, H. Susanto, J.A.D. Wattis, and E. Goldobin. Existence and stability analysis of semifluxons in disk-shaped two-dimensional 0-π Josephson junctions. Phys. Rev. B 82, 174504-15 (2010)."
  },
  {
    "id": "2010-existence-stability-and-dynamics-of-solitary-waves-in-spino",
    "title": "Existence, Stability, and Dynamics of Solitary Waves in Spinor Dynamical Lattices",
    "authors": "Z. Shi, H. Susanto, R.L. Horne, N. Whitaker, and P.G. Kevrekidis",
    "year": 2010,
    "type": "article",
    "venue": "J. Phys. A: Math. Theor. 43, 505203 (2010).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/1751-8121_43_50_505203.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "Z. Shi, H. Susanto, R.L. Horne, N. Whitaker, and P.G. Kevrekidis. Existence, Stability, and Dynamics of Solitary Waves in Spinor Dynamical Lattices. J. Phys. A: Math. Theor. 43, 505203 (2010)."
  },
  {
    "id": "2010-localized-mode-interactions-in-0-josephson-junctions",
    "title": "Localized mode interactions in 0-π Josephson junctions",
    "authors": "H. Susanto and G. Derks",
    "year": 2010,
    "type": "article",
    "venue": "Phys. Rev. B 82, 132301-4 (2010).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/e132301.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and G. Derks. Localized mode interactions in 0-π Josephson junctions. Phys. Rev. B 82, 132301-4 (2010)."
  },
  {
    "id": "2010-localized-standing-waves-in-inhomogeneous-schrodinger-equat",
    "title": "Localized standing waves in inhomogeneous Schrödinger equations",
    "authors": "R. Marangell, C.K.R.T. Jones, and H. Susanto",
    "year": 2010,
    "type": "article",
    "venue": "Nonlinearity 23, 2059 (2010).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/0951-7715_23_9_002.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "R. Marangell, C.K.R.T. Jones, and H. Susanto. Localized standing waves in inhomogeneous Schrödinger equations. Nonlinearity 23, 2059 (2010)."
  },
  {
    "id": "2009-discrete-breathers-in-a-two-dimensional-spring-mass-lattice",
    "title": "Discrete breathers in a two-dimensional spring-mass lattice",
    "authors": "X. Yi, J.A.D. Wattis, H. Susanto, and L.J. Cummings",
    "year": 2009,
    "type": "article",
    "venue": "J. Phys. A: Math. Theor. 42, 355207 (2009).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/a9_35_355207.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "X. Yi, J.A.D. Wattis, H. Susanto, and L.J. Cummings. Discrete breathers in a two-dimensional spring-mass lattice. J. Phys. A: Math. Theor. 42, 355207 (2009)."
  },
  {
    "id": "2009-existence-and-stability-analysis-of-finite-0-0-josephson-ju",
    "title": "Existence and stability analysis of finite 0-π-0 Josephson junctions",
    "authors": "S. Ahmad, H. Susanto, and J.A.D. Wattis",
    "year": 2009,
    "type": "article",
    "venue": "Phys. Rev. B 80, 064515-9 (2009).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevB_80_064515.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "S. Ahmad, H. Susanto, and J.A.D. Wattis. Existence and stability analysis of finite 0-π-0 Josephson junctions. Phys. Rev. B 80, 064515-9 (2009)."
  },
  {
    "id": "2009-few-lattice-site-systems-of-discrete-self-trapping-equation",
    "title": "Few-lattice-site systems of discrete self-trapping equations",
    "authors": "H. Susanto,",
    "year": 2009,
    "type": "chapter",
    "venue": "in P.G. Kevrekidis, Discrete Nonlinear Schrödinger Equations, Springer, Heidelberg, pp. 249-257 (2009).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/few-lattice.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto,. Few-lattice-site systems of discrete self-trapping equations. in P.G. Kevrekidis, Discrete Nonlinear Schrödinger Equations, Springer, Heidelberg, pp. 249-257 (2009)."
  },
  {
    "id": "2009-fluxons-interactions-in-a-josephson-junction-with-a-phase-s",
    "title": "Fluxons interactions in a Josephson junction with a phase-shift",
    "authors": "H. Susanto and J.A. Espínola-Rocha",
    "year": 2009,
    "type": "article",
    "venue": "Phys. Letts. A 373, 1387-1391 (2009).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/science6.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and J.A. Espínola-Rocha. Fluxons interactions in a Josephson junction with a phase-shift. Phys. Letts. A 373, 1387-1391 (2009)."
  },
  {
    "id": "2009-interlaced-solitons-and-vortices-in-coupled-dnls-lattices",
    "title": "Interlaced solitons and vortices in coupled DNLS lattices",
    "authors": "J. Cuevas, Q.E. Hoq, H. Susanto and P.G. Kevrekidis",
    "year": 2009,
    "type": "article",
    "venue": "Phys. D 238, 2216-2226 (2009).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/science8.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "J. Cuevas, Q.E. Hoq, H. Susanto and P.G. Kevrekidis. Interlaced solitons and vortices in coupled DNLS lattices. Phys. D 238, 2216-2226 (2009)."
  },
  {
    "id": "2009-newtons-methods-basins-of-attraction-revisited",
    "title": "Newton's method's basins of attraction revisited",
    "authors": "H. Susanto and N. Karjanto",
    "year": 2009,
    "type": "article",
    "venue": "Applied Mathematics and Computation 215, 1084-1090 (2009).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/science7.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and N. Karjanto. Newton's method's basins of attraction revisited. Applied Mathematics and Computation 215, 1084-1090 (2009)."
  },
  {
    "id": "2008-boundary-driven-waveguide-arrays-supratransmission-and-sadd",
    "title": "Boundary driven waveguide arrays: supratransmission and saddle-node bifurcations",
    "authors": "H. Susanto",
    "year": 2008,
    "type": "article",
    "venue": "SIAM J. Appl. Math. 69, 111-125 (2008).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/SMM000111.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto. Boundary driven waveguide arrays: supratransmission and saddle-node bifurcations. SIAM J. Appl. Math. 69, 111-125 (2008)."
  },
  {
    "id": "2008-calculated-threshold-of-supratransmission-phenomena-in-wave",
    "title": "Calculated threshold of supratransmission phenomena in waveguide arrays with saturable nonlinearity",
    "authors": "H. Susanto and N. Karjanto",
    "year": 2008,
    "type": "chapter",
    "venue": "J. Nonlinear Opt. Phys. Mater. 17 , 159-165 (2008).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/pg159.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and N. Karjanto. Calculated threshold of supratransmission phenomena in waveguide arrays with saturable nonlinearity. J. Nonlinear Opt. Phys. Mater. 17 , 159-165 (2008)."
  },
  {
    "id": "2008-dipole-and-quadrupole-solitons-in-optically-induced-two-dim",
    "title": "Dipole and quadrupole solitons in optically-induced two-dimensional defocusing photonic lattices",
    "authors": "H. Susanto, K. Law, P.G. Kevrekidis, L. Tang, C. Lou, X. Wang, and Z. Chen",
    "year": 2008,
    "type": "article",
    "venue": "Phys. D 237, 3123-3134 (2008).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/science5.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, K. Law, P.G. Kevrekidis, L. Tang, C. Lou, X. Wang, and Z. Chen. Dipole and quadrupole solitons in optically-induced two-dimensional defocusing photonic lattices. Phys. D 237, 3123-3134 (2008)."
  },
  {
    "id": "2008-effects-of-time-periodic-linear-coupling-on-two-component-b",
    "title": "Effects of Time-Periodic Linear Coupling on Two-Component Bose-Einstein Condensates in Two Dimensions",
    "authors": "H. Susanto, P.G. Kevrekidis, B.A. Malomed, and F. Kh. Abdullaev",
    "year": 2008,
    "type": "article",
    "venue": "Phys. Letts. A 372, 1631-1638 (2008).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/science4.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, P.G. Kevrekidis, B.A. Malomed, and F. Kh. Abdullaev. Effects of Time-Periodic Linear Coupling on Two-Component Bose-Einstein Condensates in Two Dimensions. Phys. Letts. A 372, 1631-1638 (2008)."
  },
  {
    "id": "2008-plane-waves-and-localized-modes-in-quadratic-waveguide-arra",
    "title": "Plane waves and localized modes in quadratic waveguide arrays",
    "authors": "H. Susanto, R.L. Horne, N. Whitaker, and P.G. Kevrekidis",
    "year": 2008,
    "type": "article",
    "venue": "Phys. Rev. A 77, 033805-16 (2008).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevA_77_033805.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, R.L. Horne, N. Whitaker, and P.G. Kevrekidis. Plane waves and localized modes in quadratic waveguide arrays. Phys. Rev. A 77, 033805-16 (2008)."
  },
  {
    "id": "2008-self-trapping-of-optical-vortices-in-photonic-lattices-opti",
    "title": "Self-Trapping of Optical Vortices in Photonic Lattices Optically Induced with Self-Defocusing Nonlinearity",
    "authors": "D. Song, L. Tang, C. Lou, X. Wang, J. Xu, Z. Chen, H. Susanto, K. Law, and P. G. Kevrekidis",
    "year": 2008,
    "type": "chapter",
    "venue": "Conference on Lasers and Electro-Optics/Quantum Electronics and Laser Science Conference and Photonic Applications Systems Technologies, OSA Technical Digest (CD) (Optical Society of America, 2008), paper QTuI6.",
    "links": [
      {
        "label": "PDF",
        "url": "papers/Song_gapVortex_CLEO08_final.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "D. Song, L. Tang, C. Lou, X. Wang, J. Xu, Z. Chen, H. Susanto, K. Law, and P. G. Kevrekidis. Self-Trapping of Optical Vortices in Photonic Lattices Optically Induced with Self-Defocusing Nonlinearity. Conference on Lasers and Electro-Optics/Quantum Electronics and Laser Science Conference and Photonic Applications Systems Technologies, OSA Technical Digest (CD) (Optical Society of America, 2008), paper QTuI6."
  },
  {
    "id": "2008-self-trapping-of-optical-vortices-in-waveguide-lattices-wit",
    "title": "Self-trapping of optical vortices in waveguide lattices with a self-defocusing nonlinearity",
    "authors": "D. Song, L. Tang, C. Lou, X. Wang, W. Li, X. Chen, K. Law, H. Susanto, P.G. Kevrekidis, J. Xu, and Z. Chen",
    "year": 2008,
    "type": "article",
    "venue": "Opt. Express 16, 10110-10116 (2008).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/B9F4C43A-BDB9-137E-C1C78C3198BB1350_164912.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "D. Song, L. Tang, C. Lou, X. Wang, W. Li, X. Chen, K. Law, H. Susanto, P.G. Kevrekidis, J. Xu, and Z. Chen. Self-trapping of optical vortices in waveguide lattices with a self-defocusing nonlinearity. Opt. Express 16, 10110-10116 (2008)."
  },
  {
    "id": "2008-solitons-and-vortices-in-triangular-defocusing-photonic-lat",
    "title": "Solitons and vortices in triangular defocusing photonic lattices",
    "authors": "K.J.H. Law, H. Susanto, and P.G. Kevrekidis",
    "year": 2008,
    "type": "article",
    "venue": "Phys. Rev. A 78, 033802-13 (2008).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevA_78_033802.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "K.J.H. Law, H. Susanto, and P.G. Kevrekidis. Solitons and vortices in triangular defocusing photonic lattices. Phys. Rev. A 78, 033802-13 (2008)."
  },
  {
    "id": "2007-cerenkov-like-radiation-in-a-binary-schrodinger-flow-past-a",
    "title": "Cerenkov-like radiation in a binary Schrödinger flow past an obstacle",
    "authors": "H. Susanto, P.G. Kevrekidis, R. Carretero-Gonzalez, B.A. Malomed, D.J. Frantzeskakis, and A.R. Bishop,",
    "year": 2007,
    "type": "article",
    "venue": "Phys. Rev. A 75, 055601-4 (2007).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevA_75_055601.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, P.G. Kevrekidis, R. Carretero-Gonzalez, B.A. Malomed, D.J. Frantzeskakis, and A.R. Bishop,. Cerenkov-like radiation in a binary Schrödinger flow past an obstacle. Phys. Rev. A 75, 055601-4 (2007)."
  },
  {
    "id": "2007-dark-solitons-in-discrete-lattices-saturable-versus-cubic-n",
    "title": "Dark Solitons in Discrete Lattices: Saturable versus Cubic Nonlinearities",
    "authors": "E. P. Fitrakis, P.G. Kevrekidis, H. Susanto, and D.J. Frantzeskakis,",
    "year": 2007,
    "type": "article",
    "venue": "Phys. Rev. E 75, 066608-12 (2007).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevE_75_066608.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "E. P. Fitrakis, P.G. Kevrekidis, H. Susanto, and D.J. Frantzeskakis,. Dark Solitons in Discrete Lattices: Saturable versus Cubic Nonlinearities. Phys. Rev. E 75, 066608-12 (2007)."
  },
  {
    "id": "2007-discrete-surface-solitons-in-two-dimensions",
    "title": "Discrete surface solitons in two dimensions",
    "authors": "H. Susanto, P.G. Kevrekidis, B.A. Malomed, R. Carretero-Gonzalez, and D.J. Frantzeskakis,",
    "year": 2007,
    "type": "article",
    "venue": "Phys. Rev. E 75, 056605-8 (2007).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevE_75_056605.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, P.G. Kevrekidis, B.A. Malomed, R. Carretero-Gonzalez, and D.J. Frantzeskakis,. Discrete surface solitons in two dimensions. Phys. Rev. E 75, 056605-8 (2007)."
  },
  {
    "id": "2007-mobility-of-discrete-solitons-in-quadratically-nonlinear-me",
    "title": "Mobility of discrete solitons in quadratically nonlinear media",
    "authors": "H. Susanto, P.G. Kevrekidis, R. Carretero-Gonzalez, B.A. Malomed, and D.J. Frantzeskakis,",
    "year": 2007,
    "type": "article",
    "venue": "Phys. Rev. Lett. 99, 214103-4 (2007).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevLett_99_214103.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, P.G. Kevrekidis, R. Carretero-Gonzalez, B.A. Malomed, and D.J. Frantzeskakis,. Mobility of discrete solitons in quadratically nonlinear media. Phys. Rev. Lett. 99, 214103-4 (2007)."
  },
  {
    "id": "2007-observation-of-dipole-like-gap-solitons-in-waveguide-lattic",
    "title": "Observation of dipole-like gap solitons in waveguide lattices induced with a self-defocusing nonlinearity",
    "authors": "L. Tang, C. Lou, X. Wang, D. Song, X. Chen, J. Xu, Z. Chen, H. Susanto, K. Law, and P.G. Kevrekidis",
    "year": 2007,
    "type": "article",
    "venue": "Opt. Lett. 32, 3011-3013 (2007).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/8B2B7D33-BDB9-137E-CA45C53EF8520362_142949.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "L. Tang, C. Lou, X. Wang, D. Song, X. Chen, J. Xu, Z. Chen, H. Susanto, K. Law, and P.G. Kevrekidis. Observation of dipole-like gap solitons in waveguide lattices induced with a self-defocusing nonlinearity. Opt. Lett. 32, 3011-3013 (2007)."
  },
  {
    "id": "2007-stability-analysis-of-kinks-in-a-0-josephson-junction",
    "title": "Stability analysis of π-kinks in a 0-π Josephson junction",
    "authors": "G. Derks, A. Doelman, S.A. van Gils, H. Susanto,",
    "year": 2007,
    "type": "article",
    "venue": "SIAM J. Appl. Dyn. Syst. 6, 99-141 (2007).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/SJA000099.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "G. Derks, A. Doelman, S.A. van Gils, H. Susanto,. Stability analysis of π-kinks in a 0-π Josephson junction. SIAM J. Appl. Dyn. Syst. 6, 99-141 (2007)."
  },
  {
    "id": "2007-static-and-dynamic-properties-of-fluxons-in-a-zig-zag-0-jos",
    "title": "Static and dynamic properties of fluxons in a zig-zag 0-π Josephson junction",
    "authors": "H. Susanto, Darminto, S.A. van Gils,",
    "year": 2007,
    "type": "article",
    "venue": "Phys. Letts. A 361, 270-276 (2007).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/science3.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, Darminto, S.A. van Gils,. Static and dynamic properties of fluxons in a zig-zag 0-π Josephson junction. Phys. Letts. A 361, 270-276 (2007)."
  },
  {
    "id": "2006-high-order-mode-soliton-structures-in-two-dimensional-latti",
    "title": "High-Order-Mode Soliton Structures in Two-Dimensional Lattices with Defocusing Nonlinearity",
    "authors": "P.G. Kevrekidis, H. Susanto, and Z. Chen,",
    "year": 2006,
    "type": "article",
    "venue": "Phys. Rev. E 74, 066606-9 (2006).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevE_74_066606.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "P.G. Kevrekidis, H. Susanto, and Z. Chen,. High-Order-Mode Soliton Structures in Two-Dimensional Lattices with Defocusing Nonlinearity. Phys. Rev. E 74, 066606-9 (2006)."
  },
  {
    "id": "2006-josephson-junctions-with-phase-shifts-stability-analysis-of",
    "title": "Josephson junctions with Phase Shifts - Stability Analysis of Fractional Fluxons",
    "authors": "H. Susanto,",
    "year": 2006,
    "type": "thesis",
    "venue": "University of Twente (2006). ISBN: 90-365-2283-8.",
    "links": [
      {
        "label": "PDF",
        "url": "papers/thesis.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto,. Josephson junctions with Phase Shifts - Stability Analysis of Fractional Fluxons. University of Twente (2006). ISBN: 90-365-2283-8."
  },
  {
    "id": "2006-localized-modes-and-phonon-scattering-of-a-fractional-kink",
    "title": "Localized modes and phonon scattering of a fractional kink",
    "authors": "H. Susanto,",
    "year": 2006,
    "type": "article",
    "venue": "Phys. Rev. E 73, 026608-7 (2006).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevE_73_026608.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto,. Localized modes and phonon scattering of a fractional kink. Phys. Rev. E 73, 026608-7 (2006)."
  },
  {
    "id": "2006-stability-of-discrete-solitons-in-the-presence-of-parametri",
    "title": "Stability of discrete solitons in the presence of parametric driving",
    "authors": "H. Susanto, Q.E. Hoq, and P.G. Kevrekidis,",
    "year": 2006,
    "type": "article",
    "venue": "Phys. Rev. E 74, 067601-4 (2006).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevE_74_067601.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, Q.E. Hoq, and P.G. Kevrekidis,. Stability of discrete solitons in the presence of parametric driving. Phys. Rev. E 74, 067601-4 (2006)."
  },
  {
    "id": "2005-controllable-plasma-energy-bands-in-a-1d-crystal-of-fractio",
    "title": "Controllable plasma energy bands in a 1D crystal of fractional Josephson vortices",
    "authors": "H. Susanto, E. Goldobin, D. Koelle, R. Kleiner, and S. A. van Gils,",
    "year": 2005,
    "type": "article",
    "venue": "Phys. Rev. B 71, 174510-4 (2005).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevB_71_174510.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, E. Goldobin, D. Koelle, R. Kleiner, and S. A. van Gils,. Controllable plasma energy bands in a 1D crystal of fractional Josephson vortices. Phys. Rev. B 71, 174510-4 (2005)."
  },
  {
    "id": "2005-discrete-dark-solitons-with-multiple-holes",
    "title": "Discrete dark solitons with multiple holes",
    "authors": "H. Susanto and M. Johansson,",
    "year": 2005,
    "type": "article",
    "venue": "Phys. Rev. E 72, 016605-8 (2005).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevE_72_016605.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and M. Johansson,. Discrete dark solitons with multiple holes. Phys. Rev. E 72, 016605-8 (2005)."
  },
  {
    "id": "2005-existence-and-stability-analysis-of-solitary-waves-in-a-tri",
    "title": "Existence and stability analysis of solitary waves in a tricrystal junction",
    "authors": "H. Susanto and S.A. van Gils,",
    "year": 2005,
    "type": "article",
    "venue": "Phys. Lett. A 338, 239-246 (2005).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/science2.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and S.A. van Gils,. Existence and stability analysis of solitary waves in a tricrystal junction. Phys. Lett. A 338, 239-246 (2005)."
  },
  {
    "id": "2005-oscillatory-eigenmodes-and-stability-of-one-and-two-arbitra",
    "title": "Oscillatory eigenmodes and stability of one and two arbitrary fractional vortices in long Josephson 0-κ-junctions",
    "authors": "E. Goldobin, H. Susanto, D. Koelle, R. Kleiner, and S. A. van Gils,",
    "year": 2005,
    "type": "article",
    "venue": "Phys. Rev. B 71, 104518-8 (2005).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevB_71_104518.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "E. Goldobin, H. Susanto, D. Koelle, R. Kleiner, and S. A. van Gils,. Oscillatory eigenmodes and stability of one and two arbitrary fractional vortices in long Josephson 0-κ-junctions. Phys. Rev. B 71, 104518-8 (2005)."
  },
  {
    "id": "2005-vector-solitons-with-an-embedded-domain-wall",
    "title": "Vector solitons with an embedded domain wall",
    "authors": "P.G. Kevrekidis, H. Susanto, R. Carretero-Gonzalez, B.A. Malomed, and D.J. Frantzeskakis,",
    "year": 2005,
    "type": "article",
    "venue": "Phys. Rev. E 72, 066604-11 (2005).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevE_72_066604.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "P.G. Kevrekidis, H. Susanto, R. Carretero-Gonzalez, B.A. Malomed, and D.J. Frantzeskakis,. Vector solitons with an embedded domain wall. Phys. Rev. E 72, 066604-11 (2005)."
  },
  {
    "id": "2004-analysis-on-the-stability-of-josephson-vortices-at-tricryst",
    "title": "Analysis on the stability of Josephson vortices at tricrystal boundaries: a 3Φ_0/2-flux case",
    "authors": "H. Susanto, S. A. van Gils, A. Doelman, and G. Derks,",
    "year": 2004,
    "type": "article",
    "venue": "Phys. Rev. B 69, 212503-4 (2004).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevB_69_212503.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, S. A. van Gils, A. Doelman, and G. Derks,. Analysis on the stability of Josephson vortices at tricrystal boundaries: a 3Φ_0/2-flux case. Phys. Rev. B 69, 212503-4 (2004)."
  },
  {
    "id": "2004-instability-of-a-lattice-semifluxon-in-a-current-biased-arr",
    "title": "Instability of a lattice semifluxon in a current-biased array of 0-π Josephson junctions",
    "authors": "H. Susanto and S. A. van Gils,",
    "year": 2004,
    "type": "article",
    "venue": "Phys. Rev. B 69, 092507-4, (2004).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevB_69_092507.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and S. A. van Gils,. Instability of a lattice semifluxon in a current-biased array of 0-π Josephson junctions. Phys. Rev. B 69, 092507-4, (2004)."
  },
  {
    "id": "2004-semifluxons-with-a-hump-in-a-0-josephson-junction",
    "title": "Semifluxons with a hump in a 0-π Josephson junction",
    "authors": "H. Susanto and S. A. van Gils,",
    "year": 2004,
    "type": "chapter",
    "venue": "Physica C, 408-410 , 579-580 (2004).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/science.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and S. A. van Gils,. Semifluxons with a hump in a 0-π Josephson junction. Physica C, 408-410 , 579-580 (2004)."
  },
  {
    "id": "2003-semifluxons-in-a-long-josephson-junction-with-a-discontinui",
    "title": "Semifluxons in a long Josephson junction with a π-discontinuity point",
    "authors": "H. Susanto and S. A. van Gils, in F. Dumortier, H. Broer, J. Mawhin, A. Vanderbauwhede, and S. V. Lunel (Eds.), Equadiff 2003: International Conference On Differential Equations, Hasselt 2003, World Scientific, Singapore, pp. 807-812 (2005).",
    "year": 2003,
    "type": "chapter",
    "venue": "H. Susanto and S. A. van Gils, in F. Dumortier, H. Broer, J. Mawhin, A. Vanderbauwhede, and S. V. Lunel (Eds.), Equadiff 2003: International Conference On Differential Equations, Hasselt 2003, World Scientific, Singapore, pp. 807-812 (2005).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/vangils.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and S. A. van Gils, in F. Dumortier, H. Broer, J. Mawhin, A. Vanderbauwhede, and S. V. Lunel (Eds.), Equadiff 2003: International Conference On Differential Equations, Hasselt 2003, World Scientific, Singapore, pp. 807-812 (2005).. Semifluxons in a long Josephson junction with a π-discontinuity point. H. Susanto and S. A. van Gils, in F. Dumortier, H. Broer, J. Mawhin, A. Vanderbauwhede, and S. V. Lunel (Eds.), Equadiff 2003: International Conference On Differential Equations, Hasselt 2003, World Scientific, Singapore, pp. 807-812 (2005)."
  },
  {
    "id": "2003-static-semifluxons-in-a-long-josephson-junction-with-discon",
    "title": "Static semifluxons in a long Josephson junction with π-discontinuity points",
    "authors": "H. Susanto, S. A. van Gils, T. P. P. Visser, Ariando, H. J. H. Smilde, and H. Hilgenkamp,",
    "year": 2003,
    "type": "article",
    "venue": "Phys. Rev. B 68, 104501-8 (2003).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/PhysRevB_68_104501.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, S. A. van Gils, T. P. P. Visser, Ariando, H. J. H. Smilde, and H. Hilgenkamp,. Static semifluxons in a long Josephson junction with π-discontinuity points. Phys. Rev. B 68, 104501-8 (2003)."
  },
  {
    "id": "2002-on-kink-dynamics-of-a-fluxon-in-stacked-josephson-junctions",
    "title": "On kink-dynamics of a fluxon in stacked Josephson junctions",
    "authors": "H. Susanto, T. P. P. Visser and S. A. van Gils,",
    "year": 2002,
    "type": "chapter",
    "venue": "Proceedings ITB 34 , 325-331 (2002).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/jbptitbpp-gdl-grey-2002-susantotpp-1755-proc.on--o.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto, T. P. P. Visser and S. A. van Gils,. On kink-dynamics of a fluxon in stacked Josephson junctions. Proceedings ITB 34 , 325-331 (2002)."
  },
  {
    "id": "2001-drying-a-liquid-paint-layer",
    "title": "Drying a Liquid Paint Layer",
    "authors": "H. Susanto and B. W. van de Fliert,",
    "year": 2001,
    "type": "chapter",
    "venue": "Memorandum No.1583, Faculty of Mathematical Sciences, University of Twente The Netherlands, 2001.",
    "links": [
      {
        "label": "PDF",
        "url": "papers/dryingliquid.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto and B. W. van de Fliert,. Drying a Liquid Paint Layer. Memorandum No.1583, Faculty of Mathematical Sciences, University of Twente The Netherlands, 2001."
  },
  {
    "id": "2001-on-the-solution-of-fluid-surface-flow-caused-by-a-line-sour",
    "title": "On the solution of fluid surface flow caused by a line source using the decomposition method",
    "authors": "H. Susanto,",
    "year": 2001,
    "type": "chapter",
    "venue": "Proceedings ITB 34 , 27-35 (2001).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/decmet.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "H. Susanto,. On the solution of fluid surface flow caused by a line source using the decomposition method. Proceedings ITB 34 , 27-35 (2001)."
  },
  {
    "id": "2000-caravan-awnings-a-geometrical-problem",
    "title": "Caravan awnings: a geometrical problem",
    "authors": "B. van 't Hof, H. Margaretha, H. Susanto and F. P. H. van Beckum,",
    "year": 2000,
    "type": "chapter",
    "venue": "Proceedings of the Thirty-ninth European Study Group with Industry SWI 2000, 45-55 (2001).",
    "links": [
      {
        "label": "PDF",
        "url": "papers/gerjak.pdf",
        "kind": "pdf"
      }
    ],
    "citation": "B. van 't Hof, H. Margaretha, H. Susanto and F. P. H. van Beckum,. Caravan awnings: a geometrical problem. Proceedings of the Thirty-ninth European Study Group with Industry SWI 2000, 45-55 (2001)."
  },
  {
    "id": "2000-hot-spot-formations-in-microwave-heating",
    "title": "Hot-spot formations in microwave heating",
    "authors": "(in Indonesian)",
    "year": 2000,
    "type": "chapter",
    "venue": "H. Susanto and Andonowati, J. of Ind. Math. Soc. MIHMI 6 , 162-170 (2000).",
    "links": [],
    "citation": "(in Indonesian). Hot-spot formations in microwave heating. H. Susanto and Andonowati, J. of Ind. Math. Soc. MIHMI 6 , 162-170 (2000)."
  },
  {
    "id": "1999-fluid-surface-flow-caused-by-a-line-source",
    "title": "Fluid surface flow caused by a line source",
    "authors": "(in Indonesian)",
    "year": 1999,
    "type": "chapter",
    "venue": "H. Susanto and L. H. Wiryanto, Proceedings of the National Seminar of Association of Aerodynamics Specialists 1 , 16-19 (1999).",
    "links": [],
    "citation": "(in Indonesian). Fluid surface flow caused by a line source. H. Susanto and L. H. Wiryanto, Proceedings of the National Seminar of Association of Aerodynamics Specialists 1 , 16-19 (1999)."
  }
];

const icons = {
  copy: `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 8h10v12H8z"></path><path d="M6 16H4V4h12v2"></path></svg>`,
  external: `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14 5h5v5"></path><path d="m19 5-9 9"></path><path d="M19 14v5H5V5h5"></path></svg>`,
  file: `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 4h9l3 3v13H6z"></path><path d="M14 4v4h4M8.5 12h7M8.5 15.5h7"></path></svg>`
};

const state = {
  type: "all",
  year: "all",
  query: ""
};

const publicationList = document.querySelector("#publication-list");
const publicationCount = document.querySelector("#publication-count");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#publication-search");
const yearFilter = document.querySelector("#year-filter");
const toast = document.querySelector("#toast");
const currentYear = document.querySelector("#current-year");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#site-nav");

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return entities[character];
  });
}

function typeLabel(type) {
  const labels = {
    article: "Article",
    chapter: "Chapter/Proceeding",
    thesis: "Thesis"
  };
  return labels[type] || type;
}

function bibtexEntryType(publication) {
  if (publication.type === "thesis") return "phdthesis";

  if (publication.type === "chapter") {
    const venue = `${publication.venue} ${publication.title}`.toLowerCase();
    return /proceedings|conference|workshop|proc\.|spie|aip|conf\.|symposium/.test(venue)
      ? "inproceedings"
      : "incollection";
  }

  return "article";
}

function bibtexAuthorList(authors) {
  const cleaned = String(authors || "")
    .replace(/\s+/g, " ")
    .replace(/,\s*$/, "")
    .trim();

  if (!cleaned || /^\(/.test(cleaned)) return "";

  return cleaned
    .replace(/\s*,?\s+and\s+/g, ", ")
    .split(/\s*,\s*/)
    .flatMap((author) => author.split(/\s+and\s+/))
    .map(formatBibtexAuthor)
    .filter(Boolean)
    .join(" and ")
    .replace(/\s+and\s+and\s+/g, " and ");
}

function formatBibtexAuthor(author) {
  const name = String(author || "")
    .replace(/\s+/g, " ")
    .replace(/,\s*$/, "")
    .trim();

  if (!name || /^\(/.test(name)) return "";
  if (name.includes(",")) return name;

  const parts = name.split(" ").filter(Boolean);
  if (parts.length < 2) return name;

  const particles = new Set(["al", "da", "de", "del", "der", "di", "du", "la", "le", "van", "von"]);
  let surnameStart = parts.length - 1;

  while (surnameStart > 0 && particles.has(parts[surnameStart - 1].toLowerCase())) {
    surnameStart -= 1;
  }

  const family = parts.slice(surnameStart).join(" ");
  const given = parts.slice(0, surnameStart).join(" ");
  return `${family}, ${given}`;
}

function firstAuthorLastName(authors) {
  const cleaned = bibtexAuthorList(authors);
  if (!cleaned) return "susanto";

  const firstAuthor = cleaned.split(/\s+and\s+/)[0].trim();
  return firstAuthor.split(",")[0]
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}-]/gu, "")
    .toLowerCase() || "susanto";
}

function bibtexKey(publication) {
  const titleWords = String(publication.title || "")
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, " ")
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 3)
    .slice(0, 3)
    .join("");

  return `${firstAuthorLastName(publication.authors)}${publication.year}${titleWords || "publication"}`;
}

function bibtexValue(value) {
  const greekTokens = [
    ["φ", "\\phi"],
    ["Φ", "\\Phi"],
    ["π", "\\pi"],
    ["κ", "\\kappa"],
    ["α", "\\alpha"],
    ["β", "\\beta"],
    ["γ", "\\gamma"],
    ["δ", "\\delta"],
    ["λ", "\\lambda"],
    ["ω", "\\omega"]
  ];

  const placeholders = new Map();
  let text = String(value ?? "")
    .replace(/[–—]/g, "--")
    .replace(/\s+/g, " ")
    .trim();

  greekTokens.forEach(([character, command], index) => {
    const token = String.fromCharCode(0xe000 + index);
    placeholders.set(token, `{$${command}$}`);
    text = text.replaceAll(character, token);
  });

  text = text
    .replace(/([{}#$%&_])/g, "\\$1")
    .trim();

  placeholders.forEach((replacement, token) => {
    text = text.replaceAll(token, replacement);
  });

  return text;
}

function normalizeJournalName(journal) {
  const cleaned = String(journal || "")
    .replace(/\s+/g, " ")
    .replace(/\s+,/g, ",")
    .trim();

  const expansions = [
    [/^Phys\. Rev\. A$/i, "Physical Review A"],
    [/^Phys\. Rev\. B$/i, "Physical Review B"],
    [/^Phys\. Rev\. C$/i, "Physical Review C"],
    [/^Phys\. Rev\. D$/i, "Physical Review D"],
    [/^Phys\. Rev\. E$/i, "Physical Review E"],
    [/^Phys\. Rev\. Lett\.$/i, "Physical Review Letters"],
    [/^Nonlinear Dyn\.$/i, "Nonlinear Dynamics"],
    [/^J\. Phys\. A: Mathematical and Theoretical$/i, "Journal of Physics A: Mathematical and Theoretical"],
    [/^J\. Phys\. B: At\. Mol\. Opt\. Phys\.$/i, "Journal of Physics B: Atomic, Molecular and Optical Physics"],
    [/^J\. Nonlinear Opt\. Phys\. Mater\.$/i, "Journal of Nonlinear Optical Physics and Materials"]
  ];

  const match = expansions.find(([pattern]) => pattern.test(cleaned));
  return match ? match[1] : cleaned;
}

function publisherForJournal(journal) {
  if (/^Physical Review/.test(journal)) return "APS";
  if (/^SIAM /.test(journal)) return "SIAM";
  return "";
}

function cleanBibtexPages(pages) {
  return String(pages || "")
    .replace(/\s*\(\d{4}\)\.?\s*$/g, "")
    .replace(/[–—]/g, "--")
    .replace(/\s+/g, "")
    .replace(/\.$/, "")
    .trim();
}

function parseArticleVenue(publication) {
  const raw = String(publication.venue || "")
    .replace(/\s+/g, " ")
    .replace(/\s+,/g, ",")
    .replace(/,\s+/g, ", ")
    .trim();
  const yearPattern = Number.isFinite(Number(publication.year)) ? String(publication.year) : "\\d{4}";
  const withoutYear = raw
    .replace(new RegExp(`\\s*\\(${yearPattern}\\)\\.?\\s*$`), "")
    .replace(/\.$/, "")
    .trim();

  const patterns = [
    /^(.+?)\s+20\d{2},\s*(\d+(?:-\d+)?)\s*\(([^)]+)\),?\s*(.+)$/,
    /^(.+?)\s+(\d+(?:-\d+)?)\s*\(([^)]+)\),?\s*(.+)$/,
    /^(.+?)\s+(\d+(?:-\d+)?)\s*,\s*(.+)$/
  ];

  let parsed = { journal: normalizeJournalName(raw) };

  for (const pattern of patterns) {
    const match = withoutYear.match(pattern);
    if (!match) continue;

    parsed = {
      journal: normalizeJournalName(match[1]),
      volume: match[2],
      number: match[4] ? match[3] : "",
      pages: cleanBibtexPages(match[4] || match[3])
    };
    break;
  }

  if (
    parsed.journal &&
    !parsed.number &&
    /^Physical Review [A-Z]$/.test(parsed.journal) &&
    /^\d{6}$/.test(parsed.pages || "")
  ) {
    parsed.number = String(Number(parsed.pages.slice(0, 2)));
  }

  parsed.publisher = publisherForJournal(parsed.journal);
  return parsed;
}

function bibtexFor(publication) {
  const entryType = bibtexEntryType(publication);
  let fields;

  if (entryType === "article") {
    const venue = parseArticleVenue(publication);
    fields = [
      ["title", publication.title],
      ["author", bibtexAuthorList(publication.authors)],
      ["journal", venue.journal],
      ["volume", venue.volume],
      ["number", venue.number],
      ["pages", venue.pages],
      ["year", publication.year],
      ["publisher", venue.publisher]
    ];
  } else {
    const venueField = entryType === "phdthesis" ? "school" : "booktitle";
    fields = [
      ["title", publication.title],
      ["author", bibtexAuthorList(publication.authors)],
      [venueField, publication.venue],
      ["year", publication.year]
    ];
  }

  const pdfLink = (publication.links || []).find((link) => link.kind === "pdf" || link.label === "PDF");
  if (pdfLink) fields.push(["url", externalPaperUrl(pdfLink.url)]);

  const renderedFields = fields
    .filter(([, value]) => String(value ?? "").trim())
    .map(([key, value]) => `  ${key} = {${bibtexValue(value)}}`)
    .join(",\n");

  return `@${entryType}{${bibtexKey(publication)},\n${renderedFields}\n}`;
}

function publicationMatches(publication) {
  const haystack = [
    publication.title,
    publication.authors,
    publication.venue,
    publication.year,
    publication.type,
    ...(publication.links || []).map((link) => link.label)
  ].join(" ").toLowerCase();

  const matchesQuery = !state.query || haystack.includes(state.query.toLowerCase());
  const matchesType = state.type === "all" || publication.type === state.type;
  const matchesYear = state.year === "all" || String(publication.year) === state.year;

  return matchesQuery && matchesType && matchesYear;
}

function renderYearOptions() {
  const years = [...new Set(publications.map((publication) => publication.year))]
    .filter((year) => year !== "n.d.")
    .sort((a, b) => b - a);

  years.forEach((year) => {
    const option = document.createElement("option");
    option.value = String(year);
    option.textContent = String(year);
    yearFilter.appendChild(option);
  });
}

function renderPublicationLinks(publication) {
  const links = (publication.links || []).map((link) => {
    const icon = link.kind === "pdf" ? icons.file : icons.external;
    return `
            <a class="publication-link" href="${escapeHTML(externalPaperUrl(link.url))}" target="_blank" rel="noreferrer">
              ${icon}<span>${escapeHTML(link.label)}</span>
            </a>`;
  });

  links.push(`
            <button class="publication-copy" type="button" data-publication-id="${escapeHTML(publication.id)}">
              ${icons.copy}<span>Cite</span>
            </button>`);

  return links.join("");
}

function renderPublications() {
  const filtered = publications
    .filter(publicationMatches)
    .sort((a, b) => {
      const yearA = Number.isFinite(Number(a.year)) ? Number(a.year) : -Infinity;
      const yearB = Number.isFinite(Number(b.year)) ? Number(b.year) : -Infinity;
      return yearB - yearA || a.title.localeCompare(b.title);
    });

  publicationList.innerHTML = filtered.map((publication) => {
    const typeClass = `type-${publication.type}`;
    return `
      <li class="publication-item">
        <span class="publication-index" aria-hidden="true"></span>
        <article>
          <div class="publication-meta">
            <span class="tag">${escapeHTML(publication.year)}</span>
            <span class="tag ${typeClass}">${escapeHTML(typeLabel(publication.type))}</span>
          </div>
          <h3 class="publication-title">${escapeHTML(publication.title)}</h3>
          <p class="authors">${escapeHTML(publication.authors)}</p>
          <p class="venue">${escapeHTML(publication.venue)}</p>
          <div class="publication-actions">
            ${renderPublicationLinks(publication)}
          </div>
        </article>
      </li>
    `;
  }).join("");

  publicationCount.textContent = `${filtered.length} of ${publications.length} publications shown`;
  emptyState.hidden = filtered.length > 0;

  document.querySelectorAll(".publication-copy").forEach((button) => {
    button.addEventListener("click", () => {
      const publication = publications.find((item) => item.id === button.dataset.publicationId);
      if (publication) copyCitation(bibtexFor(publication));
    });
  });
}

async function copyCitation(citation) {
  try {
    await navigator.clipboard.writeText(citation);
    showToast("BibTeX copied.");
  } catch {
    const textArea = document.createElement("textarea");
    textArea.value = citation;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    textArea.remove();
    showToast("BibTeX copied.");
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 2200);
}

document.querySelectorAll("[data-type]").forEach((button) => {
  button.addEventListener("click", () => {
    state.type = button.dataset.type;
    document.querySelectorAll("[data-type]").forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    renderPublications();
  });
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value.trim();
  renderPublications();
});

yearFilter.addEventListener("change", (event) => {
  state.year = event.target.value;
  renderPublications();
});

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  });
});

currentYear.textContent = new Date().getFullYear();
document.querySelectorAll('a[href^="papers/"]').forEach((link) => {
  link.href = externalPaperUrl(link.getAttribute("href"));
});
renderYearOptions();
renderPublications();
