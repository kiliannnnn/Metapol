import type { LearnArticle } from '@/lib/learn/types';

export const elections: LearnArticle = {
  slug: 'elections',
  emoji: '🗳️',
  title: {
    en: 'French elections, explained simply',
    fr: 'Les élections françaises, expliquées simplement',
  },
  summary: {
    en: 'Presidential, legislative, municipal, European... France holds many kinds of elections. Here is what each one decides and how the voting actually works.',
    fr: 'Présidentielle, législatives, municipales, européennes... La France connaît de nombreuses élections. Voici ce que chacune décide et comment le vote fonctionne concrètement.',
  },
  sections: [
    {
      kind: 'text',
      title: {
        en: 'Two big families of voting systems',
        fr: 'Deux grandes familles de modes de scrutin',
      },
      body: {
        en: 'Before looking at each election, one key distinction helps understand them all: majority voting versus proportional voting.\n\nIn a majority system (scrutin majoritaire), the candidate or list with the most votes wins the seat, and the others get nothing. It usually produces clear winners and stable majorities, but smaller political currents can end up with few or no seats.\n\nIn a proportional system (scrutin proportionnel), voters choose between lists of candidates, and each list receives a share of the seats that roughly matches its share of the votes. It reflects the diversity of opinions more faithfully, but it can make majorities harder to build.\n\nFrance uses both families, and sometimes a mix of the two, depending on the election.',
        fr: 'Avant de passer chaque élection en revue, une distinction clé permet de toutes les comprendre : le scrutin majoritaire et le scrutin proportionnel.\n\nAu scrutin majoritaire, le candidat ou la liste qui obtient le plus de voix remporte le siège, et les autres n\'ont rien. Ce système dégage des vainqueurs clairs et des majorités stables, mais les courants politiques plus petits peuvent se retrouver avec peu ou pas de sièges.\n\nAu scrutin proportionnel, les électeurs choisissent entre des listes de candidats, et chaque liste reçoit une part des sièges à peu près proportionnelle à sa part des voix. Ce système reflète plus fidèlement la diversité des opinions, mais il peut rendre les majorités plus difficiles à construire.\n\nLa France utilise les deux familles, et parfois un mélange des deux, selon l\'élection.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'Presidential and legislative elections',
        fr: 'Élection présidentielle et élections législatives',
      },
      body: {
        en: 'The presidential election chooses the head of state for five years. It is a two-round majority vote: if no candidate wins more than half of the votes in the first round, the top two candidates face each other in a second round two weeks later. The candidate with the most votes in that duel is elected.\n\nThe legislative elections choose the 577 deputies of the National Assembly, also for five years. The country is divided into 577 constituencies, and each one elects its deputy with a two-round majority vote. To reach the second round, a candidate must either come in the top two, or win the votes of at least 12.5 percent of registered voters. A candidate who wins an absolute majority in round one, with at least a quarter of registered voters, is elected immediately.\n\nSince 2002, the legislative elections usually take place a few weeks after the presidential one, which tends to give the new President a majority in the Assembly. But nothing guarantees it: voters remain free to choose otherwise.',
        fr: 'L\'élection présidentielle désigne le chef de l\'État pour cinq ans. C\'est un scrutin majoritaire à deux tours : si aucun candidat n\'obtient plus de la moitié des voix au premier tour, les deux candidats arrivés en tête s\'affrontent au second tour, deux semaines plus tard. Celui qui obtient le plus de voix dans ce duel est élu.\n\nLes élections législatives désignent les 577 députés de l\'Assemblée nationale, également pour cinq ans. Le pays est découpé en 577 circonscriptions, et chacune élit son député au scrutin majoritaire à deux tours. Pour accéder au second tour, un candidat doit soit figurer parmi les deux premiers, soit obtenir les voix d\'au moins 12,5 % des électeurs inscrits. Un candidat qui obtient la majorité absolue dès le premier tour, avec au moins un quart des inscrits, est élu immédiatement.\n\nDepuis 2002, les législatives ont généralement lieu quelques semaines après la présidentielle, ce qui tend à donner au nouveau Président une majorité à l\'Assemblée. Mais rien ne le garantit : les électeurs restent libres de choisir autrement.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'Local elections: senators, mayors, departments',
        fr: 'Élections locales : sénateurs, maires, départements',
      },
      body: {
        en: 'The senatorial elections are indirect: citizens do not vote themselves. The 348 senators are elected by an electoral college of about 162,000 grands électeurs, mostly delegates of municipal councils, plus deputies and local councillors. Senators serve six years, and half of the seats are renewed every three years.\n\nThe municipal elections choose city councils, which then elect the mayor, every six years. The rules depend on the size of the town. Under 1,000 inhabitants, voters can cross out or mix names from different lists. From 1,000 inhabitants, voters choose a complete list, and the winning list gets a bonus of seats so the town has a clear majority.\n\nThe departmental elections choose the councillors of each department, every six years. Each canton elects a binôme, a pair made of one woman and one man who run together, with a two-round majority vote. This rule guarantees exact gender parity in departmental councils.',
        fr: 'Les élections sénatoriales sont indirectes : les citoyens ne votent pas eux-mêmes. Les 348 sénateurs sont élus par un collège d\'environ 162 000 grands électeurs, surtout des délégués des conseils municipaux, auxquels s\'ajoutent les députés et les élus locaux. Les sénateurs sont élus pour six ans, et la moitié des sièges est renouvelée tous les trois ans.\n\nLes élections municipales désignent les conseils municipaux, qui élisent ensuite le maire, tous les six ans. Les règles dépendent de la taille de la commune. En dessous de 1 000 habitants, les électeurs peuvent rayer ou mélanger des noms de listes différentes. À partir de 1 000 habitants, on vote pour une liste entière, et la liste gagnante reçoit une prime en sièges pour que la commune ait une majorité claire.\n\nLes élections départementales désignent les conseillers de chaque département, tous les six ans. Chaque canton élit un binôme, c\'est-à-dire une femme et un homme qui se présentent ensemble, au scrutin majoritaire à deux tours. Cette règle garantit une parité exacte dans les conseils départementaux.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'Regional, European elections and referendums',
        fr: 'Élections régionales, européennes et référendums',
      },
      body: {
        en: 'The regional elections choose the regional councils every six years. The system is proportional with a majority bonus: seats are shared between lists according to their scores, but the leading list receives an extra quarter of the seats. The region gets both a fair representation of opinions and a workable majority.\n\nThe European elections choose France\'s members of the European Parliament every five years. The whole country forms a single constituency, and seats are distributed proportionally between national lists that win at least 5 percent of the votes.\n\nFinally, a referendum asks all voters a direct question, to be answered yes or no. It can be used to approve certain bills or a revision of the Constitution. Referendums are rare: they are called at the initiative of the President, on a proposal of the Government or the Parliament, and in a specific shared-initiative procedure involving members of Parliament and citizens.',
        fr: 'Les élections régionales désignent les conseils régionaux tous les six ans. Le mode de scrutin est proportionnel avec une prime majoritaire : les sièges sont répartis entre les listes selon leurs scores, mais la liste arrivée en tête reçoit en plus un quart des sièges. La région bénéficie ainsi à la fois d\'une représentation fidèle des opinions et d\'une majorité pour agir.\n\nLes élections européennes désignent les représentants de la France au Parlement européen tous les cinq ans. Le pays entier forme une circonscription unique, et les sièges sont répartis à la proportionnelle entre les listes nationales ayant obtenu au moins 5 % des voix.\n\nEnfin, le référendum pose directement une question à tous les électeurs, qui répondent par oui ou par non. Il peut servir à approuver certains projets de loi ou une révision de la Constitution. Les référendums sont rares : ils sont décidés à l\'initiative du Président, sur proposition du Gouvernement ou du Parlement, et il existe aussi une procédure d\'initiative partagée associant parlementaires et citoyens.',
      },
    },
    {
      kind: 'steps',
      title: {
        en: 'A two-round election, step by step',
        fr: 'Une élection à deux tours, étape par étape',
      },
      intro: {
        en: 'Most national elections in France follow the same rhythm. Here is the typical journey, using the presidential election as an example.',
        fr: 'La plupart des élections nationales suivent le même rythme en France. Voici le parcours type, avec l\'exemple de l\'élection présidentielle.',
      },
      steps: [
        {
          title: { en: 'Declaring a candidacy', fr: 'Déclarer sa candidature' },
          body: {
            en: 'Candidates make themselves known and meet the legal conditions. For the presidential election, each candidate must gather the signed support of 500 elected officials, called parrainages, checked by the Constitutional Council.',
            fr: 'Les candidats se font connaître et remplissent les conditions légales. Pour la présidentielle, chaque candidat doit réunir le soutien signé de 500 élus, les parrainages, vérifiés par le Conseil constitutionnel.',
          },
        },
        {
          title: { en: 'The official campaign', fr: 'La campagne officielle' },
          body: {
            en: 'Candidates present their programmes. Strict rules apply: campaign spending is capped and audited, and broadcast time on radio and television is regulated so that candidates are treated fairly.',
            fr: 'Les candidats présentent leurs programmes. Des règles strictes s\'appliquent : les dépenses de campagne sont plafonnées et contrôlées, et le temps de parole à la radio et à la télévision est encadré pour garantir un traitement équitable.',
          },
        },
        {
          title: { en: 'Round one', fr: 'Le premier tour' },
          body: {
            en: 'Voters go to their polling station, usually on a Sunday, and vote by secret ballot. If a candidate wins more than half of the votes, the election ends here. Otherwise, a second round is needed.',
            fr: 'Les électeurs se rendent dans leur bureau de vote, généralement un dimanche, et votent à bulletin secret. Si un candidat obtient plus de la moitié des voix, l\'élection s\'arrête là. Sinon, un second tour est nécessaire.',
          },
        },
        {
          title: { en: 'Qualifying for round two', fr: 'La qualification pour le second tour' },
          body: {
            en: 'For the presidential election, only the two best-placed candidates go through. For legislative elections, the rule is different: the top two qualify, plus any candidate supported by at least 12.5 percent of registered voters.',
            fr: 'À la présidentielle, seuls les deux candidats arrivés en tête se qualifient. Aux législatives, la règle est différente : les deux premiers se qualifient, ainsi que tout candidat ayant réuni au moins 12,5 % des électeurs inscrits.',
          },
        },
        {
          title: { en: 'Round two', fr: 'Le second tour' },
          body: {
            en: 'Two weeks later (one week for legislative elections), voters choose between the remaining candidates. The candidate with the most votes wins.',
            fr: 'Deux semaines plus tard (une semaine pour les législatives), les électeurs départagent les candidats restants. Celui qui obtient le plus de voix l\'emporte.',
          },
        },
        {
          title: { en: 'Validation of the results', fr: 'La validation des résultats' },
          body: {
            en: 'For the presidential election and referendums, the Constitutional Council checks that the vote was regular, rules on any complaints and proclaims the official results. It also judges disputes about legislative and senatorial elections.',
            fr: 'Pour la présidentielle et les référendums, le Conseil constitutionnel vérifie la régularité du vote, tranche les éventuelles réclamations et proclame les résultats officiels. Il juge aussi les contestations relatives aux élections législatives et sénatoriales.',
          },
        },
      ],
    },
    {
      kind: 'facts',
      title: {
        en: 'Who can vote, and how',
        fr: 'Qui peut voter, et comment',
      },
      items: [
        {
          label: { en: 'Voting age', fr: 'Âge pour voter' },
          value: { en: '18 years old', fr: '18 ans' },
        },
        {
          label: { en: 'Who can vote', fr: 'Qui peut voter' },
          value: {
            en: 'French citizens with civic rights; EU citizens living in France may vote in municipal and European elections',
            fr: 'Les citoyens français jouissant de leurs droits civiques ; les citoyens de l\'UE résidant en France peuvent voter aux municipales et aux européennes',
          },
        },
        {
          label: { en: 'How to register', fr: 'Comment s\'inscrire' },
          value: {
            en: 'On the electoral roll of your town, online via service-public.fr or at the town hall; young people are usually registered automatically at 18',
            fr: 'Sur la liste électorale de sa commune, en ligne via service-public.fr ou en mairie ; les jeunes sont en général inscrits automatiquement à 18 ans',
          },
        },
        {
          label: { en: 'If you are away on election day', fr: 'En cas d\'absence le jour du vote' },
          value: {
            en: 'You can give a proxy (procuration) to another voter who will vote in your name',
            fr: 'Vous pouvez donner procuration à un autre électeur, qui votera en votre nom',
          },
        },
      ],
    },
    {
      kind: 'datasets',
      title: {
        en: 'Explore the data',
        fr: 'Explorer les données',
      },
      intro: {
        en: 'Every election result in France is published as open data, polling station by polling station. Try these searches on data.gouv.fr.',
        fr: 'Tous les résultats des élections françaises sont publiés en open data, bureau de vote par bureau de vote. Essayez ces recherches sur data.gouv.fr.',
      },
      queries: [
        {
          label: { en: 'Presidential election results', fr: 'Résultats de l\'élection présidentielle' },
          query: 'résultats élections présidentielle',
        },
        {
          label: { en: 'Legislative election results', fr: 'Résultats des élections législatives' },
          query: 'résultats élections législatives',
        },
        {
          label: { en: 'Electoral rolls', fr: 'Listes électorales' },
          query: 'liste électorale',
        },
      ],
    },
  ],
};
