import type { LearnArticle } from '@/lib/learn/types';

export const viePolitique: LearnArticle = {
  slug: 'vie-politique',
  emoji: '📊',
  title: {
    en: 'How French political life works',
    fr: 'Comment fonctionne la vie politique française',
  },
  summary: {
    en: 'Parties, money, transparency and the left-right divide: a plain-language guide to how political life is organised and funded in France.',
    fr: 'Partis, argent, transparence et clivage gauche-droite : un guide en langage simple sur l\'organisation et le financement de la vie politique en France.',
  },
  sections: [
    {
      kind: 'text',
      title: {
        en: 'What is a political party?',
        fr: 'Qu\'est-ce qu\'un parti politique ?',
      },
      body: {
        en: 'A political party is an association of people who share broadly similar ideas and want to put them into practice by winning elections. Parties select candidates, write programmes, train future officeholders and keep debate alive between elections.\n\nIn France, parties are not just tolerated: they are written into the Constitution. Article 4 says that parties "contribute to the expression of suffrage", meaning they help voters turn opinions into votes. They may form and operate freely, as long as they respect national sovereignty and democracy.\n\nAnyone can create a party. Legally, most parties are simple associations. What makes them "political parties" in the eyes of the law is mainly how they are financed and the special funding rules they must follow.',
        fr: 'Un parti politique est une association de personnes qui partagent des idées proches et veulent les mettre en œuvre en gagnant des élections. Les partis choisissent des candidats, écrivent des programmes, forment de futurs élus et font vivre le débat entre deux scrutins.\n\nEn France, les partis ne sont pas seulement tolérés : ils sont inscrits dans la Constitution. L\'article 4 dit qu\'ils "concourent à l\'expression du suffrage", c\'est-à-dire qu\'ils aident les électeurs à transformer leurs opinions en votes. Ils se forment et exercent leur activité librement, à condition de respecter la souveraineté nationale et la démocratie.\n\nN\'importe qui peut créer un parti. Juridiquement, la plupart des partis sont de simples associations. Ce qui en fait des "partis politiques" au sens de la loi, c\'est surtout leur mode de financement et les règles particulières qu\'ils doivent respecter.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'How parties are funded',
        fr: 'Comment les partis sont financés',
      },
      body: {
        en: 'Running a party costs money: staff, offices, campaigns, communication. To limit the influence of private money, France combines public funding with strict caps on private donations.\n\nPublic funding is paid every year from the State budget and is split in two parts. The first part depends on results at the most recent legislative elections: a party earns money for each vote received, provided it passed a minimum threshold in enough constituencies. The second part depends on the number of members of Parliament (deputies and senators) attached to the party. This is why election night matters financially, not just politically.\n\nPrivate funding is tightly framed. Only individuals may donate: companies and other legal entities have been banned from funding parties since 1995. Donations from individuals are capped at around 7,500 euros per year, and party membership fees are also regulated. Parties must publish certified accounts, which are checked by an independent commission.',
        fr: 'Faire vivre un parti coûte de l\'argent : salariés, locaux, campagnes, communication. Pour limiter l\'influence de l\'argent privé, la France combine un financement public et un encadrement strict des dons privés.\n\nLe financement public est versé chaque année par l\'État et se divise en deux fractions. La première dépend des résultats aux dernières élections législatives : un parti reçoit une somme pour chaque voix obtenue, à condition d\'avoir dépassé un seuil minimal dans un nombre suffisant de circonscriptions. La seconde dépend du nombre de parlementaires (députés et sénateurs) rattachés au parti. C\'est pourquoi le soir d\'une élection compte aussi financièrement, pas seulement politiquement.\n\nLe financement privé est très encadré. Seules les personnes physiques peuvent donner : les entreprises et autres personnes morales n\'ont plus le droit de financer les partis depuis 1995. Les dons des particuliers sont plafonnés à environ 7 500 euros par an, et les cotisations des adhérents sont elles aussi réglementées. Les partis doivent publier des comptes certifiés, contrôlés par une commission indépendante.',
      },
    },
    {
      kind: 'facts',
      title: {
        en: 'Key figures on political money',
        fr: 'Chiffres clés de l\'argent politique',
      },
      items: [
        {
          label: {
            en: 'Donations to parties',
            fr: 'Dons aux partis',
          },
          value: {
            en: 'Capped at around 7,500 euros per person per year',
            fr: 'Plafonnés à environ 7 500 euros par personne et par an',
          },
        },
        {
          label: {
            en: 'Donations to a campaign',
            fr: 'Dons à une campagne',
          },
          value: {
            en: 'Capped at around 4,600 euros per person per election',
            fr: 'Plafonnés à environ 4 600 euros par personne et par élection',
          },
        },
        {
          label: {
            en: 'Corporate donations',
            fr: 'Dons des entreprises',
          },
          value: {
            en: 'Banned since 1995',
            fr: 'Interdits depuis 1995',
          },
        },
        {
          label: {
            en: 'Campaign spending',
            fr: 'Dépenses de campagne',
          },
          value: {
            en: 'Capped by law, with a ceiling that varies by election and population',
            fr: 'Plafonnées par la loi, avec un plafond variable selon l\'élection et la population',
          },
        },
        {
          label: {
            en: 'Reimbursement threshold',
            fr: 'Seuil de remboursement',
          },
          value: {
            en: 'In most elections, around 5% of the vote to have campaign costs partly reimbursed',
            fr: 'Dans la plupart des élections, environ 5 % des voix pour être en partie remboursé',
          },
        },
      ],
    },
    {
      kind: 'text',
      title: {
        en: 'Campaign finance: strict rules for candidates',
        fr: 'Le financement des campagnes : des règles strictes pour les candidats',
      },
      body: {
        en: 'Election campaigns follow their own money rules, separate from party funding. Each candidate has a legal spending cap, which depends on the type of election and the size of the population concerned. The goal is simple: the richest candidate should not be able to buy the election.\n\nDuring the campaign, a candidate cannot handle money directly. They must appoint a financial agent (a "mandataire financier") who collects donations and pays expenses through a dedicated bank account. After the vote, the candidate files a detailed campaign account, the "compte de campagne", listing every euro received and spent.\n\nThese accounts are examined by an independent body, the CNCCFP (National Commission for Campaign Accounts and Political Funding). If the account is sincere and the rules were respected, the State reimburses part of the campaign costs, provided the candidate obtained a minimum share of the vote, usually around 5%. If the rules were broken, the candidate can lose the reimbursement and, in serious cases, be declared ineligible.',
        fr: 'Les campagnes électorales obéissent à leurs propres règles financières, distinctes du financement des partis. Chaque candidat a un plafond légal de dépenses, qui dépend du type d\'élection et de la population concernée. L\'objectif est simple : le candidat le plus riche ne doit pas pouvoir acheter l\'élection.\n\nPendant la campagne, un candidat ne peut pas manipuler l\'argent directement. Il doit désigner un mandataire financier, qui collecte les dons et règle les dépenses via un compte bancaire dédié. Après le vote, le candidat dépose un compte de campagne détaillé, qui retrace chaque euro reçu et dépensé.\n\nCes comptes sont examinés par un organisme indépendant, la CNCCFP (Commission nationale des comptes de campagne et des financements politiques). Si le compte est sincère et que les règles ont été respectées, l\'État rembourse une partie des frais de campagne, à condition que le candidat ait obtenu un score minimal, en général environ 5 % des voix. En cas de manquement, le candidat peut perdre son remboursement et, dans les cas graves, être déclaré inéligible.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'Transparency: the HATVP and public declarations',
        fr: 'La transparence : la HATVP et les déclarations publiques',
      },
      body: {
        en: 'Since 2013, France has an independent authority dedicated to the integrity of public life: the HATVP (High Authority for the Transparency of Public Life). Its job is to make sure that public decisions are taken in the general interest, not for personal enrichment.\n\nThousands of public officials, including ministers, parliamentarians and heads of local governments, must file two documents with the HATVP. The declaration of interests lists their activities, past jobs and possible conflicts of interest. The declaration of assets lists what they own: property, savings, shares. The HATVP checks these declarations, can ask for explanations, and refers suspicious cases to the courts.\n\nMany of these declarations are public. Anyone can read them, which allows journalists and citizens to spot conflicts of interest or unexplained enrichment. Transparency does not forbid officials from having a past or a fortune; it simply puts the facts on the table.',
        fr: 'Depuis 2013, la France dispose d\'une autorité indépendante dédiée à l\'intégrité de la vie publique : la HATVP (Haute Autorité pour la transparence de la vie publique). Son rôle est de garantir que les décisions publiques sont prises dans l\'intérêt général, et non pour s\'enrichir personnellement.\n\nDes milliers de responsables publics, dont les ministres, les parlementaires et les dirigeants de collectivités locales, doivent déposer deux documents auprès de la HATVP. La déclaration d\'intérêts recense leurs activités, leurs anciens emplois et leurs possibles conflits d\'intérêts. La déclaration de patrimoine recense ce qu\'ils possèdent : immobilier, épargne, actions. La HATVP contrôle ces déclarations, peut demander des explications et signale les cas suspects à la justice.\n\nBeaucoup de ces déclarations sont publiques. Chacun peut les consulter, ce qui permet aux journalistes et aux citoyens de repérer des conflits d\'intérêts ou un enrichissement inexpliqué. La transparence n\'interdit pas aux responsables d\'avoir un passé ou un patrimoine ; elle met simplement les faits sur la table.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'Lobbying: influence in the open',
        fr: 'Le lobbying : l\'influence au grand jour',
      },
      body: {
        en: 'Lobbying means trying to influence public decisions on behalf of an interest: a company, an industry, an NGO, a trade union or a local government. It is legal, and it can even be useful, because decision-makers need information from the field. The risk is that influence stays hidden.\n\nThat is why France created a public register of interest representatives, the "répertoire des représentants d\'intérêts", kept by the HATVP. Organisations that regularly contact ministers, members of Parliament or senior officials to influence decisions must register, say who they work for, which topics they lobby on, and roughly how much they spend on it each year.\n\nThe register is freely available online. It does not record every meeting in detail, but it lets anyone see who is trying to influence which laws, and with what resources. Failing to register or to declare activities can lead to sanctions.',
        fr: 'Faire du lobbying, c\'est chercher à influencer les décisions publiques pour le compte d\'un intérêt : une entreprise, une filière, une ONG, un syndicat ou une collectivité. C\'est légal, et cela peut même être utile, car les décideurs ont besoin d\'informations de terrain. Le risque, c\'est que cette influence reste cachée.\n\nC\'est pourquoi la France a créé un registre public des représentants d\'intérêts, le répertoire des représentants d\'intérêts, tenu par la HATVP. Les organisations qui contactent régulièrement des ministres, des parlementaires ou de hauts fonctionnaires pour peser sur les décisions doivent s\'y inscrire, dire pour qui elles travaillent, sur quels sujets elles interviennent et combien elles y consacrent à peu près chaque année.\n\nLe répertoire est librement consultable en ligne. Il ne détaille pas chaque rendez-vous, mais il permet à chacun de voir qui cherche à influencer quelles lois, et avec quels moyens. Ne pas s\'inscrire ou ne pas déclarer ses activités peut entraîner des sanctions.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'Left, right and parliamentary groups',
        fr: 'Gauche, droite et groupes parlementaires',
      },
      body: {
        en: 'French political debate is traditionally organised along a left-right axis. The words date back to the Revolution, when supporters of the king sat on the right of the assembly and his opponents on the left. Very roughly, the left tends to emphasise social equality and state intervention in the economy, while the right tends to emphasise economic freedom, order and tradition. The centre borrows from both. Real parties rarely fit neatly into these boxes, and new divides (Europe, environment, immigration) cut across the old axis.\n\nInside Parliament, political life is organised through parliamentary groups ("groupes parlementaires"). A group brings together deputies or senators who are politically close, usually from the same party or coalition, once they reach a minimum number of members. Sitting in a group is not just symbolic: groups get speaking time, seats on committees, the right to propose agenda items, and public funding for their staff.\n\nMembers who join no group are called "non-inscrits" and have fewer rights in practice. When you read that "a group has filed a motion of no confidence" or "the majority is divided", it is these groups, not just parties, that are doing the work.',
        fr: 'Le débat politique français s\'organise traditionnellement autour d\'un axe gauche-droite. Les mots remontent à la Révolution, quand les partisans du roi siégeaient à droite de l\'assemblée et ses opposants à gauche. Très schématiquement, la gauche insiste plutôt sur l\'égalité sociale et l\'intervention de l\'État dans l\'économie, tandis que la droite insiste plutôt sur la liberté économique, l\'ordre et la tradition. Le centre emprunte aux deux. Les partis réels entrent rarement dans ces cases, et de nouveaux clivages (Europe, environnement, immigration) traversent l\'axe ancien.\n\nAu Parlement, la vie politique s\'organise en groupes parlementaires. Un groupe rassemble des députés ou des sénateurs politiquement proches, en général issus du même parti ou de la même coalition, dès qu\'ils atteignent un nombre minimal de membres. Appartenir à un groupe n\'est pas seulement symbolique : les groupes obtiennent du temps de parole, des sièges en commission, le droit de proposer des sujets à l\'ordre du jour et des moyens pour leurs collaborateurs.\n\nLes élus qui ne rejoignent aucun groupe sont dits "non-inscrits" et ont, en pratique, moins de droits. Quand vous lisez qu\'un "groupe a déposé une motion de censure" ou que "la majorité est divisée", ce sont ces groupes, et pas seulement les partis, qui sont à la manœuvre.',
      },
    },
    {
      kind: 'datasets',
      title: {
        en: 'Explore the data',
        fr: 'Explorer les données',
      },
      intro: {
        en: 'Political money in France is unusually well documented. These official open datasets let you check the figures yourself.',
        fr: 'L\'argent politique est particulièrement bien documenté en France. Ces jeux de données publics vous permettent de vérifier les chiffres par vous-même.',
      },
      queries: [
        {
          label: {
            en: 'Campaign accounts',
            fr: 'Comptes de campagne',
          },
          query: 'comptes de campagne',
        },
        {
          label: {
            en: 'Public funding of political parties',
            fr: 'Financement public des partis politiques',
          },
          query: 'financement partis politiques',
        },
        {
          label: {
            en: 'Register of interest representatives (lobbying)',
            fr: 'Répertoire des représentants d\'intérêts (lobbying)',
          },
          query: 'répertoire des représentants d\'intérêts',
        },
      ],
    },
  ],
};
