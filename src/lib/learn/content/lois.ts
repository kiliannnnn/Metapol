import type { LearnArticle } from '@/lib/learn/types';

export const lois: LearnArticle = {
  slug: 'lois',
  emoji: '📜',
  title: {
    en: 'How a law is made',
    fr: 'Comment une loi est faite',
  },
  summary: {
    en: 'From an idea to a rule that applies to everyone: the journey of a bill through the Assemblée nationale and the Sénat, step by step.',
    fr: 'D\'une idée à une règle qui s\'applique à tous : le parcours d\'un texte entre l\'Assemblée nationale et le Sénat, étape par étape.',
  },
  sections: [
    {
      kind: 'text',
      title: {
        en: 'Who can propose a law?',
        fr: 'Qui peut proposer une loi ?',
      },
      body: {
        en: 'In France, two kinds of actors can put a bill on the table. When the government writes the text, it is called a "projet de loi". When a member of parliament writes it, whether a deputy or a senator, it is called a "proposition de loi".\n\nIn practice, most laws that pass start as government bills. The government sets much of the parliamentary agenda, so its texts move through the process faster.\n\nCitizens cannot directly submit a bill to parliament. But they can influence the agenda through petitions, elections, and public debate.',
        fr: 'En France, deux types d\'acteurs peuvent mettre un texte sur la table. Quand le gouvernement écrit le texte, on parle de "projet de loi". Quand un parlementaire l\'écrit, député ou sénateur, on parle de "proposition de loi".\n\nEn pratique, la plupart des lois adoptées viennent du gouvernement. Celui-ci fixe une grande partie de l\'ordre du jour du Parlement, donc ses textes avancent plus vite.\n\nLes citoyens ne peuvent pas déposer directement un texte au Parlement. Mais ils peuvent peser sur l\'agenda par les pétitions, les élections et le débat public.',
      },
    },
    {
      kind: 'steps',
      title: {
        en: 'From idea to applicable law',
        fr: 'De l\'idée à la loi applicable',
      },
      intro: {
        en: 'Here is the usual journey of a text, simplified. Real life can involve several round trips, but the logic stays the same.',
        fr: 'Voici le parcours habituel d\'un texte, simplifié. Dans la réalité il peut y avoir plusieurs allers-retours, mais la logique reste la même.',
      },
      steps: [
        {
          title: {
            en: 'A text is tabled',
            fr: 'Un texte est déposé',
          },
          body: {
            en: 'The government files a "projet de loi" or a parliamentarian files a "proposition de loi" with one of the two chambers: the Assemblée nationale or the Sénat.',
            fr: 'Le gouvernement dépose un projet de loi, ou un parlementaire dépose une proposition de loi, devant l\'une des deux chambres : l\'Assemblée nationale ou le Sénat.',
          },
        },
        {
          title: {
            en: 'A commission examines it',
            fr: 'Une commission l\'examine',
          },
          body: {
            en: 'Before any vote, a smaller group of parliamentarians specialised in the topic (a "commission") studies the text in detail, hears experts, and can already modify it.',
            fr: 'Avant tout vote, un groupe restreint de parlementaires spécialisés dans le sujet (une commission) étudie le texte en détail, auditionne des experts et peut déjà le modifier.',
          },
        },
        {
          title: {
            en: 'Debate and amendments in the first chamber',
            fr: 'Débat et amendements dans la première chambre',
          },
          body: {
            en: 'The full chamber then debates the text article by article. Parliamentarians propose changes called "amendements". Each amendment is discussed and voted on, then the whole text is voted on.',
            fr: 'La chambre débat ensuite du texte article par article, en séance publique. Les parlementaires proposent des modifications appelées amendements. Chaque amendement est discuté et voté, puis l\'ensemble du texte est voté.',
          },
        },
        {
          title: {
            en: 'The "navette" with the other chamber',
            fr: 'La navette avec l\'autre chambre',
          },
          body: {
            en: 'The adopted text goes to the other chamber, which repeats the process and can change it again. The text shuttles back and forth until both chambers agree on the same wording. This back-and-forth is called the "navette parlementaire".',
            fr: 'Le texte adopté part dans l\'autre chambre, qui refait le même travail et peut encore le modifier. Le texte fait la navette jusqu\'à ce que les deux chambres s\'accordent sur une version identique. Cet aller-retour s\'appelle la navette parlementaire.',
          },
        },
        {
          title: {
            en: 'If they disagree: the commission mixte paritaire',
            fr: 'En cas de désaccord : la commission mixte paritaire',
          },
          body: {
            en: 'If the two chambers keep disagreeing, seven deputies and seven senators meet in a "commission mixte paritaire" to negotiate a compromise text. If that fails too, the government can ask the Assemblée nationale to decide alone: the Assemblée has the last word, because its members are directly elected by all voters.',
            fr: 'Si le désaccord persiste, sept députés et sept sénateurs se réunissent en commission mixte paritaire pour négocier un texte de compromis. Si cela échoue aussi, le gouvernement peut demander à l\'Assemblée nationale de trancher seule : elle a le dernier mot, car ses membres sont élus directement par tous les électeurs.',
          },
        },
        {
          title: {
            en: 'Possible check by the Conseil constitutionnel',
            fr: 'Contrôle possible du Conseil constitutionnel',
          },
          body: {
            en: 'Before the law enters into force, the Conseil constitutionnel can be asked to check that it respects the Constitution. It can be seized by the President, the Prime minister, the presidents of the chambers, or 60 deputies or 60 senators. It can strike out all or part of the text.',
            fr: 'Avant l\'entrée en vigueur, le Conseil constitutionnel peut être saisi pour vérifier que la loi respecte la Constitution. Il peut l\'être par le Président de la République, le Premier ministre, les présidents des chambres, ou 60 députés ou 60 sénateurs. Il peut censurer tout ou partie du texte.',
          },
        },
        {
          title: {
            en: 'Promulgation by the President',
            fr: 'Promulgation par le Président',
          },
          body: {
            en: 'The President of the Republic signs the law within fifteen days: this is the "promulgation". It makes the text official. The President cannot rewrite it, but can ask parliament for a new deliberation, which is rare.',
            fr: 'Le Président de la République signe la loi dans un délai de quinze jours : c\'est la promulgation. Elle rend le texte officiel. Le Président ne peut pas le réécrire, mais peut demander une nouvelle délibération au Parlement, ce qui est rare.',
          },
        },
        {
          title: {
            en: 'Publication in the Journal officiel',
            fr: 'Publication au Journal officiel',
          },
          body: {
            en: 'The law is published in the Journal officiel, the official gazette of the Republic, available online for free. In general, it becomes binding the day after publication.',
            fr: 'La loi est publiée au Journal officiel, le recueil officiel de la République, consultable gratuitement en ligne. En général, elle devient obligatoire le lendemain de sa publication.',
          },
        },
        {
          title: {
            en: 'Décrets d\'application',
            fr: 'Décrets d\'application',
          },
          body: {
            en: 'Many laws set principles but leave the details to the government. Those details come later in "décrets d\'application". Until these decrees are published, parts of a law can remain on paper without concrete effect.',
            fr: 'Beaucoup de lois fixent des principes mais laissent les détails au gouvernement. Ces détails arrivent plus tard dans des décrets d\'application. Tant que ces décrets ne sont pas publiés, des pans entiers d\'une loi peuvent rester sans effet concret.',
          },
        },
      ],
    },
    {
      kind: 'text',
      title: {
        en: 'Article 49.3: passing a law without a vote',
        fr: 'L\'article 49.3 : adopter une loi sans vote',
      },
      body: {
        en: 'Article 49, paragraph 3 of the Constitution lets the government take responsibility for a bill before the Assemblée nationale. The debate then stops and the text is considered adopted without a vote on the text itself.\n\nThere is a counterweight. Deputies have 24 hours to file a "motion de censure", a motion of no confidence. If a majority of all deputies votes for it, the text is rejected and the government must resign. If the motion fails or none is filed, the text is adopted.\n\nSo the 49.3 does not remove all control by deputies: it changes the question. Instead of voting on the law, deputies vote, indirectly, on whether the government stays in office. Its use is limited: outside budget and social security financing bills, it can only be used on one other bill per parliamentary session.',
        fr: 'L\'article 49, alinéa 3 de la Constitution permet au gouvernement d\'engager sa responsabilité sur un texte devant l\'Assemblée nationale. Le débat s\'arrête alors et le texte est considéré comme adopté sans vote sur le texte lui-même.\n\nIl existe un contrepoids. Les députés ont 24 heures pour déposer une motion de censure. Si la majorité absolue des députés la vote, le texte est rejeté et le gouvernement doit démissionner. Si la motion échoue ou qu\'aucune n\'est déposée, le texte est adopté.\n\nLe 49.3 ne supprime donc pas tout contrôle des députés : il change la question posée. Au lieu de voter sur la loi, les députés votent, indirectement, sur le maintien du gouvernement. Son usage est limité : hors textes budgétaires et de financement de la sécurité sociale, il ne peut servir que pour un seul autre texte par session parlementaire.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'Ordonnances: legislating by delegation',
        fr: 'Les ordonnances : légiférer par délégation',
      },
      body: {
        en: 'Article 38 of the Constitution allows parliament to authorise the government, for a limited time and on a defined subject, to take measures that normally belong to the law. These government texts are called "ordonnances".\n\nParliament first votes a "loi d\'habilitation" that sets the scope and the deadline. The government then adopts its ordonnances, which apply quickly. Later, parliament must vote a ratification law; without it, an ordonnance keeps only the lower legal status of a government act.\n\nOrdonnances are a way to act fast on technical or urgent matters, but they shift detailed law-writing from parliament to the government, which is why their use is often debated.',
        fr: 'L\'article 38 de la Constitution permet au Parlement d\'autoriser le gouvernement, pour une durée limitée et sur un sujet défini, à prendre des mesures qui relèvent normalement de la loi. Ces textes du gouvernement s\'appellent des ordonnances.\n\nLe Parlement vote d\'abord une loi d\'habilitation qui fixe le périmètre et le délai. Le gouvernement adopte ensuite ses ordonnances, qui s\'appliquent rapidement. Plus tard, le Parlement doit voter une loi de ratification ; sans elle, l\'ordonnance garde seulement la valeur, plus faible, d\'un acte du gouvernement.\n\nLes ordonnances permettent d\'agir vite sur des sujets techniques ou urgents, mais elles déplacent l\'écriture détaillée de la loi du Parlement vers le gouvernement, ce qui explique que leur usage soit souvent discuté.',
      },
    },
    {
      kind: 'datasets',
      title: {
        en: 'Explore the data',
        fr: 'Explorer les données',
      },
      intro: {
        en: 'The whole legislative process leaves public traces. Here are some searches to explore on data.gouv.fr.',
        fr: 'Tout le processus législatif laisse des traces publiques. Voici quelques recherches à explorer sur data.gouv.fr.',
      },
      queries: [
        {
          label: {
            en: 'Legislative dossiers',
            fr: 'Dossiers législatifs',
          },
          query: 'dossiers législatifs',
        },
        {
          label: {
            en: 'Amendments',
            fr: 'Amendements',
          },
          query: 'amendements',
        },
        {
          label: {
            en: 'Journal officiel',
            fr: 'Journal officiel',
          },
          query: 'journal officiel',
        },
      ],
    },
  ],
};
