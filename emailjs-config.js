// Configuration EmailJS
// À remplir avec tes identifiants depuis emailjs.com
const EMAILJS_CONFIG = {
  serviceID: 'SERVICE_ID_ICI',      // Remplace par ton Service ID
  contactTemplateID: 'TEMPLATE_ID_ICI',  // Remplace par ton Template ID pour formulaire contact
  newsletterTemplateID: 'TEMPLATE_NEWSLETTER_ID_ICI',  // Template pour newsletter
  publicKey: 'PUBLIC_KEY_ICI'        // Remplace par ta Public Key
};

// Initialiser EmailJS
(function() {
  if (EMAILJS_CONFIG.publicKey !== 'PUBLIC_KEY_ICI') {
    emailjs.init(EMAILJS_CONFIG.publicKey);
  }
})();
