import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message requis et doit être une chaîne de caractères' },
        { status: 400 }
      );
    }

    if (message.length > 1000) {
      return NextResponse.json(
        { error: 'Message trop long (maximum 1000 caractères)' },
        { status: 400 }
      );
    }

    let intelligentResponse = "";
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('bonjour') || lowerMessage.includes('salut') || lowerMessage.includes('hello') || lowerMessage.includes('bonsoir')) {
      intelligentResponse = `Bonjour! Je suis l'assistant IA de Synnova Tocloe, animatrice professionnelle basée à Grand-Popo au Bénin.

Je peux vous aider avec des informations sur les services d'animation d'événements, la communication digitale, les projets cinéma, l'entrepreneuriat social, et bien d'autres sujets concernant Synnova.

N'hésitez pas à me poser vos questions. Comment puis-je vous aider aujourd'hui?`;

    } else if (lowerMessage.includes('synnova') || lowerMessage.includes('service') || lowerMessage.includes('animation') || lowerMessage.includes('événement')) {
      intelligentResponse = `Synnova Tocloe est une animatrice professionnelle béninoise avec plus de 5 années d'expérience.

Ses services incluent:
- Animation d'événements (mariages, festivals, événements corporate)
- Communication digitale et stratégie de contenu
- Cinéma et régie plateau
- Entrepreneuriat social avec emballages biodégradables

Elle intervient à Grand-Popo, Cotonou, et dans tout le Bénin. Elle maîtrise parfaitement la culture béninoise et les traditions locales.

Quel aspect de ses services vous intéresse particulièrement?`;

    } else if (lowerMessage.includes('contact') || lowerMessage.includes('téléphone') || lowerMessage.includes('joindre') || lowerMessage.includes('appeler') || lowerMessage.includes('email')) {
      intelligentResponse = `Vous pouvez contacter Synnova Tocloe de plusieurs façons:

WhatsApp: XXXXXXXXXX (réponse très rapide)
Email: synnovatocloe@gmail.com
Instagram: @_synnova
Facebook: @synnovalumiere
TikTok: @_synnova

Elle est généralement disponible en journée et répond rapidement aux demandes. Pour les demandes urgentes, WhatsApp est le meilleur moyen de la joindre.`;

    } else if (lowerMessage.includes('tarif') || lowerMessage.includes('prix') || lowerMessage.includes('coût') || lowerMessage.includes('budget') || lowerMessage.includes('devis')) {
      intelligentResponse = `Les tarifs de Synnova sont personnalisés selon plusieurs facteurs:

- Type d'événement (mariage, festival, corporate, etc.)
- Durée et complexité de l'animation
- Localisation (Grand-Popo, Cotonou, autres régions)
- Services additionnels demandés
- Nombre de participants

Pour obtenir un devis précis, contactez-la par WhatsApp ou email en décrivant votre événement. Elle vous proposera une offre adaptée à votre budget et vos besoins dans les 24 heures.`;

    } else if (lowerMessage.includes('expérience') || lowerMessage.includes('parcours') || lowerMessage.includes('formation') || lowerMessage.includes('cv') || lowerMessage.includes('background')) {
      intelligentResponse = `Synnova Tocloe a un parcours riche et diversifié.

Formation: Professionnelle en Journalisme à l'UCAE (Union Culturelle et Artistique des Étudiants)

Expérience professionnelle:
- Coordinatrice UReport Grand-Popo (actuellement)
- Ex-Chargée de Communication à la Mairie des Jeunes de Grand-Popo
- Animatrice freelance depuis plus de 5 ans
- Actrice et régisseuse plateau dans plusieurs productions

Réalisations: Plus de 50 événements animés avec succès, plus de 5000 personnes touchées, collaborations avec des artistes béninois reconnus.

Elle combine expertise professionnelle et passion pour créer des expériences mémorables.`;

    } else if (lowerMessage.includes('mariage') || lowerMessage.includes('wedding')) {
      intelligentResponse = `Synnova est spécialiste de l'animation de mariages au Bénin.

Elle propose:
- Animation complète de la cérémonie
- Maîtrise de cérémonie professionnelle
- Intégration des danses et traditions béninoises
- Coordination avec musiciens et griots
- Couverture réseaux sociaux
- Création de contenu personnalisé

Elle a animé plus de 30 mariages avec succès, des cérémonies traditionnelles aux événements modernes. Elle maîtrise les protocoles culturels béninois et crée une atmosphère festive et respectueuse.

Pour votre mariage de rêve, contactez-la pour discuter de vos souhaits.`;

    } else if (lowerMessage.includes('culture') || lowerMessage.includes('tradition') || lowerMessage.includes('béninoise') || lowerMessage.includes('vodoun')) {
      intelligentResponse = `Synnova maîtrise parfaitement la culture béninoise, ce qui est une de ses plus grandes forces.

Elle connaît:
- Les traditions vodoun et les danses locales (Adjogan, Sakpata, Tchinkounmé)
- L'animation bilingue en français et langues locales (Fon, Yoruba)
- La collaboration avec griots et musiciens traditionnels
- Les protocoles culturels béninois
- L'intégration harmonieuse des traditions dans les événements modernes

Cette expertise culturelle unique fait d'elle la référence pour les événements authentiquement béninois. Elle respecte les traditions tout en créant une ambiance moderne et engageante.`;

    } else if (lowerMessage.includes('communication') || lowerMessage.includes('digital') || lowerMessage.includes('réseaux') || lowerMessage.includes('contenu')) {
      intelligentResponse = `Synnova offre des services complets en communication digitale:

Services proposés:
- Stratégie de communication adaptée à votre audience
- Création de contenu pour réseaux sociaux
- Community management et engagement
- Relations presse et médias
- Conseil en personal branding
- Couverture d'événements en direct

Elle combine créativité et expertise pour développer votre présence digitale. Elle comprend les enjeux de la jeunesse béninoise et sait créer du contenu qui résonne avec votre audience.

Vous avez un projet de communication? Contactez-la pour en discuter.`;

    } else if (lowerMessage.includes('cinéma') || lowerMessage.includes('film') || lowerMessage.includes('actrice') || lowerMessage.includes('régie')) {
      intelligentResponse = `Synnova est également actrice et régisseuse plateau dans le cinéma béninois.

Son expérience inclut:
- Jeu d'actrice dans plusieurs productions locales
- Régie plateau et coordination artistique
- Direction d'acteurs
- Production audiovisuelle

Elle a participé à des productions reconnues et continue à explorer le 7ème art. Le cinéma est pour elle un moyen puissant de raconter des histoires et de toucher les cœurs.

Si vous avez un projet cinéma, elle serait intéressée d'en discuter.`;

    } else if (lowerMessage.includes('entrepreneuriat') || lowerMessage.includes('emballage') || lowerMessage.includes('biodégradable') || lowerMessage.includes('écologie') || lowerMessage.includes('environnement')) {
      intelligentResponse = `Synnova est aussi entrepreneuse sociale engagée pour l'environnement.

Son projet:
- Création et confection d'emballages biodégradables
- Solutions éco-responsables pour les événements
- Contribution à un Bénin plus vert
- Innovation dans l'entrepreneuriat social

Elle allie passion pour l'environnement et innovation entrepreneuriale. Son objectif est de proposer des alternatives durables aux emballages traditionnels.

Si vous êtes intéressé par ses emballages éco-responsables, contactez-la pour plus d'informations.`;

    } else if (lowerMessage.includes('merci') || lowerMessage.includes('thank')) {
      intelligentResponse = `De rien! C'est un plaisir de vous aider.

Si vous avez d'autres questions sur Synnova Tocloe ou ses services, n'hésitez pas à me les poser. Vous pouvez aussi la contacter directement:

WhatsApp: XXXXXXXXXX
Email: synnovatocloe@gmail.com

Bonne journée!`;

    } else if (lowerMessage.includes('au revoir') || lowerMessage.includes('bye') || lowerMessage.includes('à bientôt') || lowerMessage.includes('goodbye')) {
      intelligentResponse = `Au revoir et à très bientôt!

Merci d'avoir découvert Synnova Tocloe. Pour vos futurs projets d'événements, de communication ou de collaboration, n'hésitez pas à la contacter:

WhatsApp: XXXXXXXXXX
Email: synnovatocloe@gmail.com
Instagram: @_synnova

Passez une excellente journée!`;

    } else {
      intelligentResponse = `Merci pour votre question!

Je suis l'assistant IA de Synnova Tocloe, animatrice professionnelle béninoise avec plus de 5 années d'expérience.

Je peux vous aider avec des informations sur:
- Ses services d'animation d'événements
- La communication digitale
- Ses projets cinéma
- L'entrepreneuriat social
- Comment la contacter
- Ses tarifs et disponibilités

Quelle information recherchez-vous exactement? N'hésitez pas à poser votre question de manière plus spécifique.`;
    }

    await new Promise(resolve => setTimeout(resolve, 800));

    return NextResponse.json({
      response: intelligentResponse,
      timestamp: new Date().toISOString(),
      provider: 'Assistant IA Synnova',
    });

  } catch (error: any) {
    console.error('Erreur API Chat:', error);

    const fallbackResponse = `Je rencontre un petit problème technique, mais je peux quand même vous aider!

Synnova Tocloe est une animatrice professionnelle au Bénin avec plus de 5 années d'expérience en animation d'événements, communication digitale, cinéma et entrepreneuriat social.

Contactez-la directement:
WhatsApp: XXXXXXXXXX
Email: synnovatocloe@gmail.com

Comment puis-je vous aider?`;

    return NextResponse.json({
      response: fallbackResponse,
      timestamp: new Date().toISOString(),
      fallback: true,
      provider: 'Système de Secours',
    });
  }
}

export async function GET() {
  return NextResponse.json(
    { message: 'API Chat Synnova - Utilisez POST pour envoyer des messages' },
    { status: 405 }
  );
}
