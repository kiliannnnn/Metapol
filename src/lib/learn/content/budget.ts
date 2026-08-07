import type { LearnArticle } from '@/lib/learn/types';

export const budget: LearnArticle = {
  slug: 'budget',
  emoji: '💶',
  title: {
    en: 'The state budget, explained',
    fr: 'Le budget de l\'État, expliqué',
  },
  summary: {
    en: 'Every autumn, France decides how to raise and spend hundreds of billions of euros. Here is where the money comes from, where it goes, and who keeps watch.',
    fr: 'Chaque automne, la France décide comment lever et dépenser des centaines de milliards d\'euros. Voici d\'où vient l\'argent, où il va, et qui surveille.',
  },
  sections: [
    {
      kind: 'text',
      title: {
        en: 'Two big money laws every year',
        fr: 'Deux grandes lois financières chaque année',
      },
      body: {
        en: 'The state budget is not a simple spreadsheet: it is a law, voted by parliament every year. It is called the "loi de finances", and the draft presented by the government is the "projet de loi de finances", or PLF. It sets the state\'s expected revenue and authorises its spending for the coming year.\n\nA second law travels alongside it: the "loi de financement de la sécurité sociale" (its draft is the PLFSS). It covers the social security system, which pays for health care, pensions and family benefits. Its sums are actually larger than the state budget itself.\n\nParliament must approve both. No tax can be collected and no public euro spent without that yearly authorisation: this principle is called "consentement à l\'impôt", consent to taxation, and it is one of the oldest ideas in democracy.',
        fr: 'Le budget de l\'État n\'est pas un simple tableau de chiffres : c\'est une loi, votée chaque année par le Parlement. On l\'appelle la loi de finances, et le texte présenté par le gouvernement est le projet de loi de finances, ou PLF. Il fixe les recettes attendues de l\'État et autorise ses dépenses pour l\'année à venir.\n\nUne deuxième loi chemine à ses côtés : la loi de financement de la sécurité sociale (son projet est le PLFSS). Elle couvre la sécurité sociale, qui finance la santé, les retraites et les prestations familiales. Ses montants dépassent d\'ailleurs ceux du budget de l\'État.\n\nLe Parlement doit approuver les deux. Aucun impôt ne peut être levé ni aucun euro public dépensé sans cette autorisation annuelle : c\'est le principe du consentement à l\'impôt, l\'une des idées les plus anciennes de la démocratie.',
      },
    },
    {
      kind: 'steps',
      title: {
        en: 'A year in the life of the budget',
        fr: 'Une année dans la vie du budget',
      },
      intro: {
        en: 'The budget follows a fixed calendar, from preparation to review of how the money was actually spent.',
        fr: 'Le budget suit un calendrier fixe, de la préparation jusqu\'au contrôle de la façon dont l\'argent a réellement été dépensé.',
      },
      steps: [
        {
          title: {
            en: 'Spring and summer: preparation',
            fr: 'Printemps et été : la préparation',
          },
          body: {
            en: 'The government arbitrates between ministries: each asks for money, the budget ministry says no a lot, and the Prime minister settles disputes. Economic forecasts for growth and inflation shape the numbers.',
            fr: 'Le gouvernement arbitre entre les ministères : chacun demande des crédits, le ministère du budget dit souvent non, et le Premier ministre tranche les désaccords. Les prévisions de croissance et d\'inflation façonnent les chiffres.',
          },
        },
        {
          title: {
            en: 'Early autumn: the PLF is presented',
            fr: 'Début de l\'automne : le PLF est présenté',
          },
          body: {
            en: 'By the first Tuesday of October at the latest, the government tables the draft budget at the Assemblée nationale, which always examines it first. The PLFSS arrives around the same time.',
            fr: 'Au plus tard le premier mardi d\'octobre, le gouvernement dépose le projet de budget à l\'Assemblée nationale, qui l\'examine toujours en premier. Le PLFSS arrive à peu près au même moment.',
          },
        },
        {
          title: {
            en: 'Autumn: 70 days to vote',
            fr: 'Automne : 70 jours pour voter',
          },
          body: {
            en: 'Parliament has 70 days in total to adopt the budget: first the Assemblée, then the Sénat, with amendments and possible round trips. If the deadline passes without a vote, the government can put the budget into force by "ordonnance", a safeguard that has almost never been needed.',
            fr: 'Le Parlement dispose de 70 jours au total pour adopter le budget : l\'Assemblée d\'abord, puis le Sénat, avec amendements et éventuels allers-retours. Si le délai expire sans vote, le gouvernement peut mettre le budget en vigueur par ordonnance, une sécurité qui n\'a presque jamais servi.',
          },
        },
        {
          title: {
            en: 'End of December: promulgation',
            fr: 'Fin décembre : la promulgation',
          },
          body: {
            en: 'After a possible check by the Conseil constitutionnel, the loi de finances is signed and published so it can apply from the 1st of January.',
            fr: 'Après un éventuel contrôle du Conseil constitutionnel, la loi de finances est promulguée et publiée pour pouvoir s\'appliquer dès le 1er janvier.',
          },
        },
        {
          title: {
            en: 'During the year: execution and adjustments',
            fr: 'En cours d\'année : exécution et ajustements',
          },
          body: {
            en: 'Ministries spend within the limits voted. If reality diverges too much from forecasts, the government proposes a corrective budget law ("loi de finances rectificative") to adjust the figures.',
            fr: 'Les ministères dépensent dans la limite des crédits votés. Si la réalité s\'écarte trop des prévisions, le gouvernement propose une loi de finances rectificative pour ajuster les chiffres.',
          },
        },
        {
          title: {
            en: 'The year after: the accounts are checked',
            fr: 'L\'année suivante : les comptes sont vérifiés',
          },
          body: {
            en: 'Parliament votes a law approving the accounts of the past year, informed by reports from the Cour des comptes. This closes the loop: authorise, spend, verify.',
            fr: 'Le Parlement vote une loi approuvant les comptes de l\'année écoulée, éclairé par les rapports de la Cour des comptes. La boucle est bouclée : autoriser, dépenser, vérifier.',
          },
        },
      ],
    },
    {
      kind: 'text',
      title: {
        en: 'Where the money comes from, where it goes',
        fr: 'D\'où vient l\'argent, où il va',
      },
      body: {
        en: 'The state\'s main resources are taxes. The largest single one is the TVA, the value-added tax included in almost every price you pay. Then come income tax, corporate tax, and many smaller taxes and duties. When taxes do not cover spending, the state borrows the difference on financial markets.\n\nOn the spending side, the biggest budgets go to education, defence, security, research, and support for local governments. One line surprises many people: the interest paid on past debt is one of the largest expenses of the state, money spent before funding any public service.\n\nPensions and health care, the largest public spending items overall, mostly sit in the social security budget rather than in the state budget, which is why the two laws are examined together.',
        fr: 'Les ressources de l\'État sont d\'abord les impôts. Le premier d\'entre eux est la TVA, la taxe sur la valeur ajoutée incluse dans presque tous les prix que vous payez. Viennent ensuite l\'impôt sur le revenu, l\'impôt sur les sociétés et de nombreuses taxes plus petites. Quand les impôts ne couvrent pas les dépenses, l\'État emprunte la différence sur les marchés financiers.\n\nCôté dépenses, les plus gros budgets vont à l\'éducation, à la défense, à la sécurité, à la recherche et au soutien aux collectivités locales. Une ligne surprend souvent : les intérêts payés sur la dette passée comptent parmi les toutes premières dépenses de l\'État, de l\'argent versé avant de financer le moindre service public.\n\nLes retraites et la santé, premiers postes de dépense publique au total, relèvent surtout du budget de la sécurité sociale et non de celui de l\'État : c\'est pourquoi les deux lois sont examinées ensemble.',
      },
    },
    {
      kind: 'facts',
      title: {
        en: 'Orders of magnitude',
        fr: 'Ordres de grandeur',
      },
      items: [
        {
          label: {
            en: 'Share of TVA in state tax revenue',
            fr: 'Part de la TVA dans les recettes fiscales de l\'État',
          },
          value: {
            en: 'Roughly a third to a half, by far the largest tax',
            fr: 'Environ un tiers à la moitié, de loin le premier impôt',
          },
        },
        {
          label: {
            en: 'Total public spending',
            fr: 'Dépense publique totale',
          },
          value: {
            en: 'Around half of GDP, among the highest levels in Europe',
            fr: 'Environ la moitié du PIB, parmi les niveaux les plus élevés d\'Europe',
          },
        },
        {
          label: {
            en: 'EU deficit reference',
            fr: 'Référence européenne de déficit',
          },
          value: {
            en: 'European rules use 3% of GDP as the reference ceiling for the yearly deficit',
            fr: 'Les règles européennes fixent 3 % du PIB comme plafond de référence pour le déficit annuel',
          },
        },
        {
          label: {
            en: 'Public debt',
            fr: 'Dette publique',
          },
          value: {
            en: 'On the order of a full year of GDP, i.e. above 100%',
            fr: 'De l\'ordre d\'une année entière de PIB, soit plus de 100 %',
          },
        },
      ],
    },
    {
      kind: 'text',
      title: {
        en: 'Deficit and debt, in plain words',
        fr: 'Déficit et dette, en langage simple',
      },
      body: {
        en: 'The deficit is a flow: it is the gap, over one year, between what public administrations spend and what they collect. France has run a deficit every year for several decades.\n\nThe debt is a stock: it is the pile of all past borrowing not yet repaid. Each yearly deficit adds to it. The state constantly borrows new money, partly to repay old loans as they come due, which works as long as lenders trust it.\n\nEuropean rules ask member states to keep deficits and debt under control, with 3% of GDP for the deficit and 60% for the debt as reference values. These are benchmarks used to monitor countries, not automatic sanctions falling from the sky.',
        fr: 'Le déficit est un flux : c\'est l\'écart, sur une année, entre ce que les administrations publiques dépensent et ce qu\'elles encaissent. La France est en déficit chaque année depuis plusieurs décennies.\n\nLa dette est un stock : c\'est l\'accumulation de tous les emprunts passés pas encore remboursés. Chaque déficit annuel vient la grossir. L\'État emprunte en permanence, en partie pour rembourser les anciens prêts qui arrivent à échéance, ce qui fonctionne tant que les prêteurs lui font confiance.\n\nLes règles européennes demandent aux États membres de maîtriser déficit et dette, avec 3 % du PIB pour le déficit et 60 % pour la dette comme valeurs de référence. Ce sont des repères servant à surveiller les pays, pas des sanctions automatiques tombées du ciel.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'Who checks, and what about local budgets?',
        fr: 'Qui contrôle, et les budgets locaux ?',
      },
      body: {
        en: 'The Cour des comptes is the independent institution that audits how public money is spent, by the state, social security and many public bodies. Its reports are public and often widely quoted. Regional chambers of accounts do the same job for local governments. Parliament also has its own control powers, through committees and rapporteurs.\n\nThe state budget is not the whole story. Municipalities, départements and regions vote their own budgets, funded by local taxes, state transfers and borrowing. Unlike the state, they are legally required to balance their day-to-day spending: they may borrow only to invest, for a school or a tramway, not to pay salaries.\n\nSo when you hear "the budget" in the news, ask which one: the state, social security, or your town. They are decided by different people, on different calendars, under different rules.',
        fr: 'La Cour des comptes est l\'institution indépendante qui vérifie l\'usage de l\'argent public, celui de l\'État, de la sécurité sociale et de nombreux organismes publics. Ses rapports sont publics et souvent très cités. Les chambres régionales des comptes font le même travail pour les collectivités locales. Le Parlement a aussi ses propres pouvoirs de contrôle, via ses commissions et ses rapporteurs.\n\nLe budget de l\'État ne dit pas tout. Communes, départements et régions votent leurs propres budgets, financés par des impôts locaux, des dotations de l\'État et l\'emprunt. Contrairement à l\'État, elles ont l\'obligation légale d\'équilibrer leurs dépenses courantes : elles ne peuvent emprunter que pour investir, pour une école ou un tramway, pas pour payer des salaires.\n\nAlors quand on parle "du budget" dans l\'actualité, demandez-vous lequel : celui de l\'État, de la sécurité sociale, ou de votre commune. Ils sont décidés par des personnes différentes, selon des calendriers et des règles différents.',
      },
    },
    {
      kind: 'datasets',
      title: {
        en: 'Explore the data',
        fr: 'Explorer les données',
      },
      intro: {
        en: 'Budget data is open. Here are some searches to explore on data.gouv.fr.',
        fr: 'Les données budgétaires sont ouvertes. Voici quelques recherches à explorer sur data.gouv.fr.',
      },
      queries: [
        {
          label: {
            en: 'State budget',
            fr: 'Budget de l\'État',
          },
          query: 'budget de l\'état',
        },
        {
          label: {
            en: 'Finance bill (PLF)',
            fr: 'Projet de loi de finances (PLF)',
          },
          query: 'plf',
        },
        {
          label: {
            en: 'Local government accounts',
            fr: 'Comptes des collectivités',
          },
          query: 'comptes des collectivités',
        },
      ],
    },
  ],
};
