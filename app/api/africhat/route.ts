import { NextRequest, NextResponse } from 'next/server';

// Fonction pour sélectionner une réponse aléatoire
function getRandomResponse(responses: string[]): string {
  return responses[Math.floor(Math.random() * responses.length)];
}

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
      const greetingResponses = [
        `Bonjour! Je suis l'assistant IA de Synnova Tocloe, animatrice professionnelle basée à Grand-Popo au Bénin. Comment puis-je vous aider aujourd'hui?`,
        `Salut! Bienvenue sur le chat de Synnova Tocloe. Je suis ici pour répondre à vos questions sur ses services d'animation, communication digitale, cinéma et entrepreneuriat. Qu'aimeriez-vous savoir?`,
        `Bonsoir! Je suis l'assistant virtuel de Synnova. N'hésitez pas à me poser vos questions sur les événements, les tarifs, ou comment la contacter.`,
        `Bonjour et bienvenue! Je représente Synnova Tocloe, une animatrice talentueuse du Bénin. Que puis-je faire pour vous?`,
        `Salut! Heureux de vous rencontrer. Je suis ici pour vous parler de Synnova et de tout ce qu'elle peut faire pour vos événements et projets.`
      ];
      intelligentResponse = getRandomResponse(greetingResponses);

    } else if (lowerMessage.includes('synnova') || lowerMessage.includes('service') || lowerMessage.includes('animation') || lowerMessage.includes('événement')) {
      const serviceResponses = [
        `Synnova Tocloe est une animatrice professionnelle béninoise avec plus de 5 années d'expérience. Elle propose animation d'événements, communication digitale, cinéma et entrepreneuriat social. Quel service vous intéresse?`,
        `Vous cherchez une animatrice de qualité? Synnova est votre solution! Elle maîtrise l'animation d'événements, la stratégie digitale, et la culture béninoise. Qu'aimeriez-vous savoir?`,
        `Synnova offre une gamme complète de services: animation d'événements (mariages, festivals, corporate), communication digitale, cinéma et emballages biodégradables. Lequel vous intéresse?`,
        `Besoin d'une animatrice professionnelle? Synnova a plus de 5 ans d'expérience et intervient partout au Bénin. Elle combine expertise et passion pour créer des événements mémorables.`,
        `Synnova Tocloe propose bien plus que de l'animation! Elle fait aussi de la communication digitale, du cinéma et de l'entrepreneuriat social. Quel domaine vous intéresse?`
      ];
      intelligentResponse = getRandomResponse(serviceResponses);

    } else if (lowerMessage.includes('contact') || lowerMessage.includes('téléphone') || lowerMessage.includes('joindre') || lowerMessage.includes('appeler') || lowerMessage.includes('email')) {
      const contactResponses = [
        `Vous pouvez joindre Synnova par WhatsApp (XXXXXXXXXX) pour une réponse rapide, ou par email (synnovatocloe@gmail.com). Elle est aussi sur Instagram @_synnova et Facebook @synnovalumiere.`,
        `Pour contacter Synnova: WhatsApp XXXXXXXXXX (le plus rapide), Email synnovatocloe@gmail.com, ou ses réseaux sociaux. Elle répond généralement en journée.`,
        `Synnova est disponible via WhatsApp (XXXXXXXXXX), email (synnovatocloe@gmail.com), Instagram (@_synnova), Facebook (@synnovalumiere) et TikTok (@_synnova).`,
        `Le meilleur moyen de joindre Synnova est WhatsApp au XXXXXXXXXX. Vous pouvez aussi lui envoyer un email à synnovatocloe@gmail.com ou la suivre sur les réseaux sociaux.`,
        `Contactez Synnova directement: WhatsApp XXXXXXXXXX (réponse rapide), Email synnovatocloe@gmail.com, ou trouvez-la sur Instagram, Facebook et TikTok.`
      ];
      intelligentResponse = getRandomResponse(contactResponses);

    } else if (lowerMessage.includes('tarif') || lowerMessage.includes('prix') || lowerMessage.includes('coût') || lowerMessage.includes('budget') || lowerMessage.includes('devis')) {
      const tarifResponses = [
        `Les tarifs de Synnova sont personnalisés selon le type d'événement, la durée, la localisation et les services demandés. Contactez-la par WhatsApp (XXXXXXXXXX) pour un devis précis dans les 24h.`,
        `Chaque événement est unique! Les tarifs dépendent de plusieurs facteurs. Décrivez votre projet à Synnova (WhatsApp XXXXXXXXXX) et elle vous proposera une offre adaptée à votre budget.`,
        `Vous cherchez un devis? Contactez Synnova directement par WhatsApp (XXXXXXXXXX) ou email (synnovatocloe@gmail.com). Elle vous répondra avec une proposition personnalisée sous 24h.`,
        `Les prix varient selon le type d'événement (mariage, festival, corporate), la durée et la localisation. Pour un devis, contactez Synnova par WhatsApp XXXXXXXXXX.`,
        `Tarifs personnalisés pour chaque projet! Contactez Synnova pour discuter de votre budget et de vos besoins. WhatsApp XXXXXXXXXX ou email synnovatocloe@gmail.com.`
      ];
      intelligentResponse = getRandomResponse(tarifResponses);

    } else if (lowerMessage.includes('expérience') || lowerMessage.includes('parcours') || lowerMessage.includes('formation') || lowerMessage.includes('cv') || lowerMessage.includes('background')) {
      const experienceResponses = [
        `Synnova a plus de 5 ans d'expérience en animation d'événements. Elle a animé plus de 50 événements, travaillé avec des artistes reconnus, et touché plus de 5000 personnes. Elle combine expertise et passion!`,
        `Parcours riche: Coordinatrice UReport Grand-Popo, ex-Chargée de Communication à la Mairie des Jeunes, animatrice freelance depuis 5+ ans, actrice et régisseuse. Formation en Journalisme à l'UCAE.`,
        `Synnova est une professionnelle expérimentée avec un parcours diversifié: animation, communication, cinéma et entrepreneuriat. Plus de 50 événements réussis et une expertise culturelle béninoise unique.`,
        `Formation en Journalisme, 5+ ans d'expérience en animation, plus de 50 événements animés, collaborations avec des artistes béninois. Synnova combine compétences professionnelles et passion créative.`,
        `Expérience variée: animation d'événements, communication digitale, cinéma, entrepreneuriat social. Synnova a prouvé son expertise à travers des dizaines de projets réussis au Bénin.`
      ];
      intelligentResponse = getRandomResponse(experienceResponses);

    } else if (lowerMessage.includes('mariage') || lowerMessage.includes('wedding')) {
      const weddingResponses = [
        `Synnova est spécialiste des mariages béninois! Elle anime plus de 30 mariages avec succès, maîtrise les traditions, collabore avec griots et musiciens. Contactez-la pour votre mariage de rêve!`,
        `Vous planifiez un mariage? Synnova propose animation complète, maîtrise de cérémonie, intégration des danses béninoises et couverture réseaux sociaux. Elle a l'expérience et la passion!`,
        `Mariages traditionnels ou modernes, Synnova les anime tous! Elle connaît les protocoles culturels béninois et crée une atmosphère festive et respectueuse. Plus de 30 mariages réussis!`,
        `Pour un mariage mémorable, Synnova est votre animatrice! Elle combine expertise professionnelle, connaissance des traditions béninoises et créativité. Contactez-la pour discuter de votre vision.`,
        `Synnova a animé plus de 30 mariages avec succès. Elle maîtrise l'animation, les traditions, et sait créer des moments inoubliables. Prête pour votre grand jour?`
      ];
      intelligentResponse = getRandomResponse(weddingResponses);

    } else if (lowerMessage.includes('culture') || lowerMessage.includes('tradition') || lowerMessage.includes('béninoise') || lowerMessage.includes('vodoun')) {
      const cultureResponses = [
        `Synnova maîtrise parfaitement la culture béninoise! Elle connaît les traditions vodoun, les danses locales (Adjogan, Sakpata), et parle français et langues locales (Fon, Yoruba). Expertise unique!`,
        `Culture béninoise, c'est la spécialité de Synnova! Elle collabore avec griots et musiciens traditionnels, respecte les protocoles culturels, et crée des événements authentiquement béninois.`,
        `Synnova est une référence pour les événements culturels béninois. Elle connaît les traditions, les danses, les protocoles, et sait les intégrer harmonieusement dans les événements modernes.`,
        `Traditions vodoun, danses locales, langues béninoises... Synnova maîtrise tout! Elle crée des événements qui respectent la culture tout en étant modernes et engageants.`,
        `Expertise culturelle béninoise: Synnova connaît les traditions, les danses, les griots, et les protocoles. Elle crée des événements authentiques et mémorables.`
      ];
      intelligentResponse = getRandomResponse(cultureResponses);

    } else if (lowerMessage.includes('communication') || lowerMessage.includes('digital') || lowerMessage.includes('réseaux') || lowerMessage.includes('contenu')) {
      const communicationResponses = [
        `Synnova offre des services complets en communication digitale: stratégie de contenu, réseaux sociaux, community management, et couverture d'événements. Elle comprend l'audience béninoise!`,
        `Communication digitale, c'est aussi la spécialité de Synnova! Elle crée du contenu engageant, gère les réseaux sociaux, et développe votre présence digitale avec créativité.`,
        `Besoin d'une stratégie digitale? Synnova propose création de contenu, community management, relations presse et personal branding. Elle combine créativité et expertise!`,
        `Synnova maîtrise la communication digitale: stratégie, contenu, réseaux sociaux, engagement. Elle sait créer du contenu qui résonne avec votre audience.`,
        `Services digitaux: stratégie de communication, création de contenu, gestion des réseaux sociaux, couverture d'événements. Synnova vous aide à développer votre présence en ligne.`
      ];
      intelligentResponse = getRandomResponse(communicationResponses);

    } else if (lowerMessage.includes('cinéma') || lowerMessage.includes('film') || lowerMessage.includes('actrice') || lowerMessage.includes('régie')) {
      const cinemaResponses = [
        `Synnova est aussi actrice et régisseuse! Elle a participé à plusieurs productions béninoises, maîtrise la régie plateau et la direction d'acteurs. Le cinéma, c'est sa passion!`,
        `Cinéma béninois: Synnova y a participé comme actrice et régisseuse. Elle combine jeu d'actrice, coordination artistique et production audiovisuelle. Intéressé par un projet?`,
        `Synnova explore le 7ème art! Elle est actrice, régisseuse plateau, et coordinatrice artistique. Elle a travaillé sur plusieurs productions reconnues au Bénin.`,
        `Vous avez un projet cinéma? Synnova est actrice, régisseuse et coordinatrice artistique. Elle apporte expertise et créativité à chaque production.`,
        `Cinéma et audiovisuel: Synnova propose jeu d'actrice, régie plateau, direction d'acteurs et production. Elle a l'expérience et la passion pour vos projets!`
      ];
      intelligentResponse = getRandomResponse(cinemaResponses);

    } else if (lowerMessage.includes('entrepreneuriat') || lowerMessage.includes('emballage') || lowerMessage.includes('biodégradable') || lowerMessage.includes('écologie') || lowerMessage.includes('environnement')) {
      const entrepreneurshipResponses = [
        `Synnova est aussi entrepreneuse! Elle crée des emballages biodégradables éco-responsables. Elle allie passion pour l'environnement et innovation entrepreneuriale. Intéressé?`,
        `Entrepreneuriat social: Synnova propose des solutions d'emballages biodégradables pour un Bénin plus vert. Elle combine innovation et engagement environnemental.`,
        `Emballages biodégradables, c'est le projet entrepreneurial de Synnova! Elle propose des alternatives durables et éco-responsables. Contactez-la pour plus d'infos.`,
        `Synnova s'engage pour l'environnement! Elle crée des emballages biodégradables innovants. Son objectif: proposer des solutions durables pour les événements et entreprises.`,
        `Projet éco-responsable: Synnova développe des emballages biodégradables. Elle combine entrepreneuriat et engagement environnemental pour un impact positif.`
      ];
      intelligentResponse = getRandomResponse(entrepreneurshipResponses);

    } else if (lowerMessage.includes('merci') || lowerMessage.includes('thank')) {
      const thankResponses = [
        `De rien! C'est un plaisir de vous aider. N'hésitez pas si vous avez d'autres questions sur Synnova. Contactez-la: WhatsApp XXXXXXXXXX ou email synnovatocloe@gmail.com.`,
        `Merci de votre intérêt! Si vous avez d'autres questions, je suis là. Vous pouvez aussi joindre Synnova directement pour discuter de vos projets.`,
        `Avec plaisir! N'hésitez pas à revenir si vous avez d'autres questions. Synnova sera heureuse de vous aider: WhatsApp XXXXXXXXXX.`,
        `De rien! Merci de votre intérêt pour Synnova. Contactez-la pour vos projets d'événements, communication ou collaboration.`,
        `Heureux d'avoir pu vous aider! Si vous avez besoin de plus d'infos, je suis disponible. Bonne journée!`
      ];
      intelligentResponse = getRandomResponse(thankResponses);

    } else if (lowerMessage.includes('au revoir') || lowerMessage.includes('bye') || lowerMessage.includes('à bientôt') || lowerMessage.includes('goodbye')) {
      const goodbyeResponses = [
        `Au revoir! Merci d'avoir découvert Synnova. Contactez-la pour vos projets: WhatsApp XXXXXXXXXX ou email synnovatocloe@gmail.com. À bientôt!`,
        `À bientôt! N'oubliez pas de contacter Synnova pour vos événements. Elle sera heureuse de vous aider. Passez une excellente journée!`,
        `Bye! Merci de votre visite. Synnova attend vos projets: WhatsApp XXXXXXXXXX. À très bientôt!`,
        `Au revoir et à très bientôt! Contactez Synnova pour transformer vos événements en moments inoubliables.`,
        `À bientôt! Merci d'avoir discuté avec moi. Synnova est prête pour vos projets: WhatsApp XXXXXXXXXX ou email synnovatocloe@gmail.com.`
      ];
      intelligentResponse = getRandomResponse(goodbyeResponses);

    } else {
      const defaultResponses = [
        `Merci pour votre question! Je suis l'assistant IA de Synnova Tocloe. Vous pouvez me demander sur ses services d'animation, communication digitale, cinéma, entrepreneuriat, tarifs ou comment la contacter.`,
        `Intéressant! Je peux vous aider avec des infos sur Synnova: ses services, son expérience, ses tarifs, ou comment la joindre. Qu'aimeriez-vous savoir?`,
        `Bonne question! Je suis ici pour vous parler de Synnova Tocloe et ses services. Posez-moi vos questions sur l'animation, la communication, le cinéma ou l'entrepreneuriat.`,
        `Je comprends votre intérêt! Vous pouvez me poser des questions sur Synnova: ses services, son parcours, ses tarifs, ou comment la contacter directement.`,
        `Merci de votre message! Je suis l'assistant de Synnova. Demandez-moi ce que vous voulez savoir sur ses services, son expérience ou comment la joindre.`,
        `Vous cherchez des infos sur Synnova? Je peux vous aider! Posez-moi vos questions sur l'animation d'événements, la communication digitale, le cinéma ou l'entrepreneuriat.`,
        `Intéressé par Synnova? Je suis là pour répondre à vos questions. Demandez-moi sur ses services, ses tarifs, son expérience ou comment la contacter.`,
        `Bonne question! Je peux vous donner des infos sur Synnova Tocloe. Qu'aimeriez-vous savoir exactement?`
      ];
      intelligentResponse = getRandomResponse(defaultResponses);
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
