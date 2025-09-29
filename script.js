// --- 1. DONNÉES DU QUIZ (JSON) ---
const quizData = {
    "questions": [
      {
        "questionNumber": 1,
        "question": "Développez l'expression suivante en utilisant l'identité remarquable appropriée : $$(3x + 5)^2$$",
        "answerOptions": [
          {
            "text": "$3x^2 + 30x + 25$",
            "rationale": "L'erreur est d'avoir oublié d'élever au carré le terme $3x$, car $(3x)^2 = 9x^2$.",
            "isCorrect": false
          },
          {
            "text": "$9x^2 + 25$",
            "rationale": "Il s'agit du développement incomplet, car il manque le double produit, $2ab = 2 \\times 3x \\times 5 = 30x$.",
            "isCorrect": false
          },
          {
            "text": "$9x^2 + 30x + 25$",
            "rationale": "Le développement de $(a+b)^2$ donne $a^2 + 2ab + b^2$, soit $(3x)^2 + 2(3x)(5) + 5^2 = 9x^2 + 30x + 25$.",
            "isCorrect": true
          },
          {
            "text": "$9x^2 + 15x + 25$",
            "rationale": "Le double produit $2ab$ a été mal calculé; $2 \\times 3x \\times 5 = 30x$ et non $15x$.",
            "isCorrect": false
          }
        ]
      },
      {
        "questionNumber": 2,
        "question": "Développez et simplifiez l'expression : $$(4x - 1)(4x + 1)$$",
        "answerOptions": [
          {
            "text": "$16x^2 - 8x - 1$",
            "rationale": "Ce résultat serait obtenu en développant $(4x-1)^2$, ce qui n'est pas le cas ici.",
            "isCorrect": false
          },
          {
            "text": "$16x^2 + 1$",
            "rationale": "Le signe de $1$ est incorrect et il manque le terme central $2ab$ (qui s'annule dans ce cas).",
            "isCorrect": false
          },
          {
            "text": "$16x^2 - 1$",
            "rationale": "La forme $(a-b)(a+b)$ se développe en $a^2 - b^2$, soit $(4x)^2 - 1^2 = 16x^2 - 1$.",
            "isCorrect": true
          },
          {
            "text": "$8x^2 - 1$",
            "rationale": "L'erreur est de ne pas avoir élevé le coefficient $4$ au carré, car $(4x)^2 = 16x^2$.",
            "isCorrect": false
          }
        ]
      },
      {
        "questionNumber": 3,
        "question": "Factorisez l'expression $$25x^2 - 30x + 9$$",
        "answerOptions": [
          {
            "text": "$(5x + 3)^2$",
            "rationale": "Cette factorisation est incorrecte car le double produit $2ab$ devrait être positif dans ce cas.",
            "isCorrect": false
          },
          {
            "text": "$(5x - 3)^2$",
            "rationale": "On reconnaît la forme $a^2 - 2ab + b^2$ avec $a=5x$ et $b=3$, puisque $a^2 = 25x^2$, $b^2 = 9$ et $-2ab = -2(5x)(3) = -30x$.",
            "isCorrect": true
          },
          {
            "text": "$5(5x^2 - 6x + 9/5)$",
            "rationale": "Bien qu'elle soit techniquement juste, cette forme n'est pas la factorisation complète en utilisant une identité remarquable.",
            "isCorrect": false
          },
          {
            "text": "$(5x - 9)^2$",
            "rationale": "Cette factorisation est incorrecte car le développement donnerait $25x^2 - 90x + 81$.",
            "isCorrect": false
          }
        ]
      },
      {
        "questionNumber": 4,
        "question": "Factorisez l'expression $$100 - 81x^2$$",
        "answerOptions": [
          {
            "text": "$(10 - 9x)(10 - 9x)$",
            "rationale": "Ceci correspondrait à la factorisation de $100 - 180x + 81x^2$.",
            "isCorrect": false
          },
          {
            "text": "$(10 - 9x)(10 + 9x)$",
            "rationale": "Ceci est la factorisation de la forme $a^2 - b^2$, où $a=10$ et $b=9x$.",
            "isCorrect": true
          },
          {
            "text": "$(10 - 9x)^2$",
            "rationale": "Ceci est la factorisation d'un carré parfait, mais l'expression donnée est une différence de carrés.",
            "isCorrect": false
          },
          {
            "text": "$19x^2$",
            "rationale": "Il est incorrect de simplement soustraire les coefficients; il faut utiliser l'identité remarquable $a^2-b^2$.",
            "isCorrect": false
          }
        ]
      },
      {
        "questionNumber": 5,
        "question": "Développez et simplifiez l'expression : $$(x-3)^2 - (2x+1)^2$$",
        "answerOptions": [
          {
            "text": "$3x^2 - 10x + 8$",
            "rationale": "Le signe devant le deuxième développement n'a pas été distribué correctement. Le résultat devrait être $-3x^2 - 10x + 8$.",
            "isCorrect": false
          },
          {
            "text": "$ -3x^2 - 10x + 8$",
            "rationale": "Le développement donne $(x^2 - 6x + 9) - (4x^2 + 4x + 1)$, soit $x^2 - 6x + 9 - 4x^2 - 4x - 1 = -3x^2 - 10x + 8$.",
            "isCorrect": true
          },
          {
            "text": "$ -3x^2 - 2x + 10$",
            "rationale": "L'erreur se situe dans le calcul du terme en $x$: $-6x - 4x = -10x$.",
            "isCorrect": false
          },
          {
            "text": "$( -x - 4)(3x - 2)$",
            "rationale": "Ceci est une forme factorisée, pas une forme développée et simplifiée. Le développement de cette option donne $ -3x^2 - 10x + 8$.",
            "isCorrect": false
          }
        ]
      },
      {
        "questionNumber": 6,
        "question": "Factorisez l'expression $$A = 4x(x+1) + 2(x+1)^2$$",
        "answerOptions": [
          {
            "text": "$2(x+1)(3x+1)$",
            "rationale": "Le facteur commun est $2(x+1)$. $2(x+1)[2x + (x+1)] = 2(x+1)(3x+1)$.",
            "isCorrect": true
          },
          {
            "text": "$(x+1)(6x+2)$",
            "rationale": "Le facteur commun $(x+1)$ est correct, mais la factorisation n'est pas complète car $6x+2 = 2(3x+1)$.",
            "isCorrect": false
          },
          {
            "text": "$6x(x+1)^2$",
            "rationale": "L'erreur est d'avoir additionné $4x$ et $2(x+1)$ de manière incorrecte et d'avoir laissé $(x+1)$ au carré.",
            "isCorrect": false
          },
          {
            "text": "$2(x+1)(3x+3)$",
            "rationale": "La simplification dans la parenthèse finale est incorrecte. La factorisation complète du facteur commun n'est pas effectuée sur le deuxième terme.",
            "isCorrect": false
          }
        ]
      },
      {
        "questionNumber": 7,
        "question": "L'expression $x^2 - 8x + c$ est un carré parfait. Quelle est la valeur de $c$ ?",
        "answerOptions": [
          {
            "text": "$c = 8$",
            "rationale": "Ce serait le cas si $-2ab = -8x$ impliquait $b=4$ et $b^2 = 16$.",
            "isCorrect": false
          },
          {
            "text": "$c = 16$",
            "rationale": "Si $a^2 - 2ab + b^2$ est le carré parfait, alors $x^2 - 8x + c$ implique que $-2ab = -8x$. Avec $a=x$, on a $2xb = 8x$, donc $b=4$. Ainsi $c = b^2 = 4^2 = 16$.",
            "isCorrect": true
          },
          {
            "text": "$c = -4$",
            "rationale": "La valeur de $c$ doit être positive pour que l'expression soit un carré parfait de type $(x-b)^2$.",
            "isCorrect": false
          },
          {
            "text": "$c = 64$",
            "rationale": "Ce serait le cas si $-2ab = -8x$ impliquait $b=4$ et $b^2 = 16$.",
            "isCorrect": false
          }
        ]
      },
      {
        "questionNumber": 8,
        "question": "Résolvez l'équation $$(2x+3)^2 = 49$$",
        "answerOptions": [
          {
            "text": "$x = 7$ et $x = -7$",
            "rationale": "Ce sont les valeurs possibles de $(2x+3)$ et non de $x$.",
            "isCorrect": false
          },
          {
            "text": "$x = 2$ et $x = -5$",
            "rationale": "Si $2x+3 = 7$, alors $2x=4$, donc $x=2$. Si $2x+3 = -7$, alors $2x=-10$, donc $x=-5$.",
            "isCorrect": true
          },
          {
            "text": "$x = 4$ et $x = -10$",
            "rationale": "Ce sont les valeurs de $2x$ et non de $x$ dans les deux cas.",
            "isCorrect": false
          },
          {
            "text": "$x = 2$",
            "rationale": "Une solution a été oubliée. L'équation $A^2=B^2$ a deux solutions, $A=B$ et $A=-B$.",
            "isCorrect": false
          }
        ]
      },
      {
        "questionNumber": 9,
        "question": "Factorisez l'expression $$4x^2 - (x - 5)^2$$",
        "answerOptions": [
          {
            "text": "$(3x - 5)(x + 5)$",
            "rationale": "On a la forme $A^2 - B^2$ avec $A=2x$ et $B=x-5$. La factorisation est $(A-B)(A+B) = (2x - (x-5))(2x + (x-5))$, soit $(2x-x+5)(3x-5) = (x+5)(3x-5)$.",
            "isCorrect": true
          },
          {
            "text": "$x(3x+10)$",
            "rationale": "Ce résultat est incorrect; le développement donne $3x^2 + 10x$.",
            "isCorrect": false
          },
          {
            "text": "$(x - 5)(x + 5)$",
            "rationale": "Cette factorisation est incomplète et incorrecte, car elle ne tient pas compte du coefficient $4$ devant $x^2$.",
            "isCorrect": false
          },
          {
            "text": "$3x^2 + 10x - 25$",
            "rationale": "Ceci est la forme développée et simplifiée de l'expression, mais la question demande la factorisation.",
            "isCorrect": false
          }
        ]
      },
      {
        "questionNumber": 10,
        "question": "Quelle est la forme développée et simplifiée de $$3(x - 2)^2 - (x + 1)(x - 1)$$",
        "answerOptions": [
          {
            "text": "$2x^2 - 6x + 11$",
            "rationale": "Le double produit de la première identité a été mal calculé : $-2(2x)$ au lieu de $-2(x)(2) = -4x$, multiplié par $3$ donne $-12x$.",
            "isCorrect": false
          },
          {
            "text": "$2x^2 - 12x + 11$",
            "rationale": "L'erreur vient de la simplification des constantes : $3(4) + 1 = 13$, et non $11$.",
            "isCorrect": false
          },
          {
            "text": "$2x^2 - 12x + 13$",
            "rationale": "Le calcul est le suivant : $3(x^2 - 4x + 4) - (x^2 - 1) = (3x^2 - 12x + 12) - x^2 + 1 = 2x^2 - 12x + 13$.",
            "isCorrect": true
          },
          {
            "text": "$3x^2 - 12x + 11$",
            "rationale": "L'expression $x^2 - 1$ a été ajoutée au lieu d'être soustraite du premier développement.",
            "isCorrect": false
          }
        ]
      }
    ]
  };
  
  // --- 2. LOGIQUE DU QUIZ (JavaScript) ---
  let currentQuestionIndex = 0;
  let score = 0;
  let answered = false;
  
  const questionArea = document.getElementById('question-area');
  const scoreDisplay = document.getElementById('score-display');
  const nextButton = document.getElementById('next-button');
  
  // Fonction pour rendre le LaTeX en HTML (utilise KaTeX)
  function renderMath() {
      // Rend les blocs d'équations (entourés de $$)
      questionArea.querySelectorAll('.katex-block').forEach(element => {
          // Enlève les $$ et affiche la formule
          const latex = element.textContent.trim().slice(2, -2);
          katex.render(latex, element, { displayMode: true, throwOnError: false });
      });
      // Rend les équations en ligne (entourées de $) - non utilisé ici, mais bonne pratique
      // La plupart des navigateurs modernes gèrent bien KaTeX pour les équations inline
  }
  
  // Fonction principale pour afficher la question courante
  function displayQuestion() {
      if (currentQuestionIndex >= quizData.questions.length) {
          showResults();
          return;
      }
  
      answered = false;
      nextButton.style.display = 'none';
      const questionData = quizData.questions[currentQuestionIndex];
      let html = '';
  
      // Affichage du titre et de la question
      html += `<h3 class="question-title">Question ${questionData.questionNumber}/${quizData.questions.length}</h3>`;
      // Remplacement des $$ par une balise pour le rendu KaTeX
      html += `<div class="question-text">${questionData.question.replace(/\$\$(.*?)\$\$/g, '<span class="katex-block">$$$1$$</span>')}</div>`;
  
      // Affichage des options
      html += '<div class="answer-options">';
      questionData.answerOptions.forEach((option, index) => {
          html += `<button data-index="${index}">${option.text}</button>`;
      });
      html += '</div>';
  
      questionArea.innerHTML = html;
      
      // Après avoir injecté le HTML, on demande à KaTeX de faire le rendu
      renderMath();
  
      // Ajout des écouteurs d'événements aux nouveaux boutons
      questionArea.querySelectorAll('.answer-options button').forEach(button => {
          button.addEventListener('click', handleAnswer);
      });
  }
  
  // Fonction de gestion de la réponse de l'utilisateur
  function handleAnswer(event) {
      if (answered) return;
      answered = true;
  
      const selectedButton = event.target;
      const optionIndex = selectedButton.getAttribute('data-index');
      const questionData = quizData.questions[currentQuestionIndex];
      const selectedOption = questionData.answerOptions[optionIndex];
  
      // Désactiver tous les boutons pour empêcher une seconde réponse
      questionArea.querySelectorAll('.answer-options button').forEach(button => {
          button.disabled = true;
          // On marque la bonne réponse en vert, peu importe le choix de l'utilisateur
          const correctOptionIndex = questionData.answerOptions.findIndex(opt => opt.isCorrect);
          if (button.getAttribute('data-index') == correctOptionIndex) {
              button.classList.add('correct');
          }
      });
  
      // Marquer la réponse de l'utilisateur
      if (selectedOption.isCorrect) {
          score++;
          selectedButton.classList.add('correct');
      } else {
          selectedButton.classList.add('incorrect');
      }
  
      // Afficher la rationale (explication)
      const rationaleDiv = document.createElement('div');
      rationaleDiv.className = 'rationale';
      rationaleDiv.innerHTML = `<strong>Explication :</strong> ${selectedOption.rationale}`;
      questionArea.appendChild(rationaleDiv);
  
      // Mettre à jour le score et afficher le bouton suivant
      scoreDisplay.textContent = `Score : ${score} / ${quizData.questions.length}`;
      nextButton.style.display = 'block';
  }
  
  // Fonction pour passer à la question suivante
  function nextQuestion() {
      currentQuestionIndex++;
      displayQuestion();
  }
  
  // Fonction d'affichage des résultats finaux
  function showResults() {
      questionArea.innerHTML = `
          <h2 style="color: var(--primary-color);">Quiz Terminé ! 👏</h2>
          <p style="font-size: 1.5em;">Votre score final est de : <strong>${score} / ${quizData.questions.length}</strong>.</p>
          <p style="font-size: 1.2em; border-top: 1px solid #eee; padding-top: 15px;">
              Bravo ! Vous avez maîtrisé les identités remarquables, compétence essentielle pour la Première Spécialité.
          </p>
          <button onclick="location.reload()" style="margin-top: 30px;">Recommencer le Quiz</button>
      `;
      nextButton.style.display = 'none';
      scoreDisplay.style.display = 'none';
  }
  
  // Initialisation : Démarrer le quiz
  nextButton.addEventListener('click', nextQuestion);
  displayQuestion();