document.addEventListener('DOMContentLoaded', () => {
  console.log("Le DOM est chargé !");

  // ================= GESTION DU SIDEBAR =================
  const menuToggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.overlay');
  const mainContent = document.querySelector('.main-container');

  if (menuToggle && sidebar && overlay && mainContent) {
    menuToggle.addEventListener('click', () => {
      console.log("Le bouton menuToggle a été cliqué !");
      sidebar.classList.toggle('active');
      overlay.classList.toggle('active');
      mainContent.classList.toggle('blur');
    });

    overlay.addEventListener('click', () => {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
      mainContent.classList.remove('blur');
    });

    const navLinks = document.querySelectorAll('.nav-list li a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        mainContent.classList.remove('blur');
      });
    });
  } else {
    console.error("Un ou plusieurs éléments du sidebar sont manquants dans le HTML !");
  }

  // ================= ANIMATION DE FADE-IN POUR LES SECTIONS =================
  const sections = document.querySelectorAll('section');
  const options = {
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, options);

  sections.forEach(section => {
    observer.observe(section);
  });

  // ================= EFFET DE PARALLAXE POUR LA SECTION HERO =================
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      hero.style.backgroundPositionY = `${scrollY * 0.5}px`;
    });
  }

  // ================= ANIMATION DE FADE-IN POUR LE TEXTE "QUI SUIS-JE ?" =================
  const aboutText = document.querySelector('.about-text');
  if (aboutText) {
    setTimeout(() => {
      aboutText.style.opacity = "1";
      aboutText.style.transform = "translateY(0)";
    }, 500);
  }

  // ================= GESTION DU BOUTON "VOIR PLUS" =================
  const voirPlusBtn = document.getElementById('voir-plus');
  const hiddenItems = document.querySelectorAll('.portfolio-item.hidden');

  if (voirPlusBtn && hiddenItems.length > 0) {
    voirPlusBtn.addEventListener('click', () => {
      hiddenItems.forEach(item => item.classList.remove('hidden'));
      voirPlusBtn.style.display = 'none';
    });
  }

  // ================= GESTION DE LA SOUMISSION DU FORMULAIRE =================
  const formBloc = document.querySelector('.form-bloc');
  if (formBloc) {
    formBloc.addEventListener('submit', function(event) {
      event.preventDefault();
      const prenom = document.getElementById('prenom')?.value;
      const nom = document.getElementById('nom')?.value;
      const message = document.getElementById('txt')?.value;

      if (prenom && nom && message) {
        alert('Merci, ' + prenom + ' ' + nom + '! Votre message a été envoyé.');
        document.getElementById('prenom').value = '';
        document.getElementById('nom').value = '';
        document.getElementById('txt').value = '';
      } else {
        alert('Veuillez remplir tous les champs du formulaire.');
      }
    });
  }

  // ================= GESTION DE LA LIGHTBOX POUR LES PDF =================
  function openPdf(pdfUrl) {
    const pdfLightbox = document.getElementById('pdf-lightbox');
    const pdfFrame = document.getElementById('pdf-frame');

    if (pdfLightbox && pdfFrame) {
      pdfFrame.src = pdfUrl;
      pdfLightbox.style.display = 'flex';
    } else {
      console.error("La lightbox ou l'iframe est manquant !");
    }
  }

  function closePdf() {
    const pdfLightbox = document.getElementById('pdf-lightbox');
    const pdfFrame = document.getElementById('pdf-frame');

    if (pdfLightbox && pdfFrame) {
      pdfFrame.src = '';
      pdfLightbox.style.display = 'none';
    }
  }

  const portfolioButtons = document.querySelectorAll('.btn-portfolio');
  portfolioButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const pdfUrl = button.getAttribute('data-pdf');
      if (pdfUrl) {
        openPdf(pdfUrl);
      } else {
        console.error("Aucun chemin PDF spécifié pour ce bouton.");
      }
    });
  });

  const closeBtn = document.querySelector('.close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', closePdf);
  }

  const pdfLightbox = document.getElementById('pdf-lightbox');
  if (pdfLightbox) {
    pdfLightbox.addEventListener('click', (e) => {
      if (e.target === pdfLightbox) {
        closePdf();
      }
    });
  }

  // ================= SUPPRESSION DE LA GESTION DE NAVIGATION STATIQUE =================
  // Cette partie a été supprimée pour garder la navigation toujours fixe
  // Plus besoin de changer le comportement de la navbar dans la section about
});
let lastScrollY = window.scrollY;
const header = document.querySelector('header');
const headerHeight = header.offsetHeight;

// Ajoute le padding au body basé sur la hauteur du header
document.body.style.paddingTop = headerHeight + 'px';

window.addEventListener('scroll', function() {
  const currentScrollY = window.scrollY;
  
  // Si on descend (scroll vers le bas) et qu'on a dépassé 100px
  if (currentScrollY > lastScrollY && currentScrollY > 100) {
    // Cache le header en le déplaçant vers le haut
    header.style.transform = 'translateY(-100%)';
  } 
  // Si on remonte (scroll vers le haut)
  else if (currentScrollY < lastScrollY) {
    // Montre le header
    header.style.transform = 'translateY(0)';
  }
  
  // Si on est tout en haut de la page
  if (currentScrollY === 0) {
    header.style.transform = 'translateY(0)';
  }
  
  lastScrollY = currentScrollY;
});