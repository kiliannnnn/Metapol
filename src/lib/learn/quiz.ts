import type { Localized } from './types';

/**
 * Bilingual multiple-choice questions derived from the "Learn" guides.
 * `correct` is the index of the right option; `guide` links back to the
 * learn article that explains the answer.
 */
export type QuizQuestion = {
  question: Localized;
  options: Localized[];
  correct: number;
  explanation: Localized;
  guide?: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    question: {
      en: 'How many deputies sit in the Assemblée nationale?',
      fr: 'Combien de députés siègent à l\'Assemblée nationale ?',
    },
    options: [
      { en: '348', fr: '348' },
      { en: '577', fr: '577' },
      { en: '925', fr: '925' },
      { en: '490', fr: '490' },
    ],
    correct: 1,
    explanation: {
      en: 'The Assemblée nationale counts 577 deputies, one per constituency. The Sénat counts 348 senators.',
      fr: 'L\'Assemblée nationale compte 577 députés, un par circonscription. Le Sénat compte 348 sénateurs.',
    },
    guide: 'institutions',
  },
  {
    question: {
      en: 'How are French senators elected?',
      fr: 'Comment les sénateurs français sont-ils élus ?',
    },
    options: [
      { en: 'Directly by all citizens', fr: 'Directement par tous les citoyens' },
      { en: 'Appointed by the President', fr: 'Nommés par le Président de la République' },
      { en: 'By an electoral college of local elected officials', fr: 'Par un collège de grands électeurs composé d\'élus locaux' },
      { en: 'By drawing lots', fr: 'Par tirage au sort' },
    ],
    correct: 2,
    explanation: {
      en: 'Senators are elected by indirect suffrage: an electoral college mostly made of municipal, departmental and regional councillors votes for them. The Senate is renewed by half every three years.',
      fr: 'Les sénateurs sont élus au suffrage indirect : un collège de grands électeurs, composé surtout d\'élus municipaux, départementaux et régionaux, vote pour eux. Le Sénat est renouvelé par moitié tous les trois ans.',
    },
    guide: 'elections',
  },
  {
    question: {
      en: 'How long is a French presidential term?',
      fr: 'Quelle est la durée du mandat présidentiel en France ?',
    },
    options: [
      { en: '7 years', fr: '7 ans' },
      { en: '4 years', fr: '4 ans' },
      { en: '6 years', fr: '6 ans' },
      { en: '5 years, renewable once in a row', fr: '5 ans, renouvelable une fois de suite' },
    ],
    correct: 3,
    explanation: {
      en: 'Since the 2000 reform, the President is elected for five years (the "quinquennat") and cannot serve more than two consecutive terms.',
      fr: 'Depuis la réforme de 2000, le Président est élu pour cinq ans (le « quinquennat ») et ne peut pas exercer plus de deux mandats consécutifs.',
    },
    guide: 'institutions',
  },
  {
    question: {
      en: 'What does article 49.3 of the Constitution allow the Government to do?',
      fr: 'Que permet l\'article 49.3 de la Constitution au Gouvernement ?',
    },
    options: [
      { en: 'Dissolve the Assemblée nationale', fr: 'Dissoudre l\'Assemblée nationale' },
      { en: 'Adopt a bill without a vote, by engaging its responsibility', fr: 'Faire adopter un texte sans vote, en engageant sa responsabilité' },
      { en: 'Organize a referendum', fr: 'Organiser un référendum' },
      { en: 'Suspend the Constitution', fr: 'Suspendre la Constitution' },
    ],
    correct: 1,
    explanation: {
      en: 'With 49.3 the Government stakes its survival on a bill: the text is adopted without a vote unless deputies pass a motion of no confidence within 48 hours — which would also topple the Government.',
      fr: 'Avec le 49.3, le Gouvernement engage sa responsabilité sur un texte : celui-ci est adopté sans vote, sauf si les députés votent une motion de censure sous 48 heures — ce qui ferait aussi tomber le Gouvernement.',
    },
    guide: 'lois',
  },
  {
    question: {
      en: 'What is the "navette parlementaire"?',
      fr: 'Qu\'est-ce que la « navette parlementaire » ?',
    },
    options: [
      { en: 'The shuttle bus between the Assembly and the Senate', fr: 'La navette de bus entre l\'Assemblée et le Sénat' },
      { en: 'The back-and-forth of a bill between the two chambers', fr: 'Les allers-retours d\'un texte de loi entre les deux chambres' },
      { en: 'The vote of the budget', fr: 'Le vote du budget' },
      { en: 'The President\'s weekly council', fr: 'Le conseil hebdomadaire du Président' },
    ],
    correct: 1,
    explanation: {
      en: 'A bill travels between the Assemblée nationale and the Sénat until both agree on the same text. If they cannot agree, the Assembly has the last word.',
      fr: 'Un texte de loi circule entre l\'Assemblée nationale et le Sénat jusqu\'à ce que les deux chambres s\'accordent sur la même version. En cas de désaccord persistant, l\'Assemblée a le dernier mot.',
    },
    guide: 'lois',
  },
  {
    question: {
      en: 'Who reviews whether a law conforms to the Constitution?',
      fr: 'Qui vérifie qu\'une loi est conforme à la Constitution ?',
    },
    options: [
      { en: 'The Conseil constitutionnel', fr: 'Le Conseil constitutionnel' },
      { en: 'The Senate', fr: 'Le Sénat' },
      { en: 'The Cour des comptes', fr: 'La Cour des comptes' },
      { en: 'The Prime Minister', fr: 'Le Premier ministre' },
    ],
    correct: 0,
    explanation: {
      en: 'The Conseil constitutionnel checks laws against the Constitution, before promulgation when it is seized, or later through a priority preliminary ruling (QPC). It also validates presidential election results.',
      fr: 'Le Conseil constitutionnel contrôle la conformité des lois à la Constitution, avant promulgation lorsqu\'il est saisi, ou ensuite via une question prioritaire de constitutionnalité (QPC). Il valide aussi les résultats de l\'élection présidentielle.',
    },
    guide: 'institutions',
  },
  {
    question: {
      en: 'Who qualifies for the second round of a presidential election?',
      fr: 'Qui se qualifie pour le second tour d\'une élection présidentielle ?',
    },
    options: [
      { en: 'Every candidate above 10%', fr: 'Tous les candidats au-dessus de 10 %' },
      { en: 'The top three candidates', fr: 'Les trois premiers candidats' },
      { en: 'The top two candidates', fr: 'Les deux candidats arrivés en tête' },
      { en: 'Candidates chosen by Parliament', fr: 'Des candidats choisis par le Parlement' },
    ],
    correct: 2,
    explanation: {
      en: 'Unless a candidate wins an absolute majority in round one, only the two best-placed candidates go to the second round — which guarantees the winner an absolute majority of votes cast.',
      fr: 'Sauf majorité absolue dès le premier tour, seuls les deux candidats arrivés en tête accèdent au second tour — ce qui garantit au vainqueur la majorité absolue des suffrages exprimés.',
    },
    guide: 'elections',
  },
  {
    question: {
      en: 'When is the state budget bill (PLF) presented to Parliament?',
      fr: 'Quand le projet de loi de finances (PLF) est-il présenté au Parlement ?',
    },
    options: [
      { en: 'In spring', fr: 'Au printemps' },
      { en: 'In autumn, with about 70 days to examine it', fr: 'À l\'automne, avec environ 70 jours pour l\'examiner' },
      { en: 'In January', fr: 'En janvier' },
      { en: 'Whenever the Government wishes', fr: 'Quand le Gouvernement le souhaite' },
    ],
    correct: 1,
    explanation: {
      en: 'The Government presents the PLF in early autumn; Parliament then has a constitutional deadline of 70 days to examine it so the budget can apply on 1 January.',
      fr: 'Le Gouvernement dépose le PLF au début de l\'automne ; le Parlement dispose ensuite d\'un délai constitutionnel de 70 jours pour l\'examiner, afin que le budget s\'applique au 1er janvier.',
    },
    guide: 'budget',
  },
  {
    question: {
      en: 'Which institution audits how public money is spent?',
      fr: 'Quelle institution contrôle la façon dont l\'argent public est dépensé ?',
    },
    options: [
      { en: 'The HATVP', fr: 'La HATVP' },
      { en: 'The Conseil d\'État', fr: 'Le Conseil d\'État' },
      { en: 'The Banque de France', fr: 'La Banque de France' },
      { en: 'The Cour des comptes', fr: 'La Cour des comptes' },
    ],
    correct: 3,
    explanation: {
      en: 'The Cour des comptes audits the accounts of the state, social security and public bodies, and publishes reports anyone can read. Regional chambers do the same for local governments.',
      fr: 'La Cour des comptes vérifie les comptes de l\'État, de la sécurité sociale et des organismes publics, et publie des rapports accessibles à tous. Les chambres régionales des comptes font de même pour les collectivités.',
    },
    guide: 'budget',
  },
  {
    question: {
      en: 'Can companies donate to French political parties?',
      fr: 'Les entreprises peuvent-elles faire des dons aux partis politiques français ?',
    },
    options: [
      { en: 'Yes, without limit', fr: 'Oui, sans limite' },
      { en: 'Yes, up to 7 500 € per year', fr: 'Oui, jusqu\'à 7 500 € par an' },
      { en: 'No — corporate donations have been banned since 1995', fr: 'Non — les dons de personnes morales sont interdits depuis 1995' },
      { en: 'Only foreign companies', fr: 'Seulement les entreprises étrangères' },
    ],
    correct: 2,
    explanation: {
      en: 'Only individuals may donate, within caps (around 7 500 € per party per year). Corporate donations were banned in 1995 to limit the influence of money on politics.',
      fr: 'Seules les personnes physiques peuvent donner, dans des plafonds (environ 7 500 € par parti et par an). Les dons d\'entreprises sont interdits depuis 1995 pour limiter l\'influence de l\'argent sur la politique.',
    },
    guide: 'vie-politique',
  },
  {
    question: {
      en: 'Who verifies candidates\' campaign accounts?',
      fr: 'Qui vérifie les comptes de campagne des candidats ?',
    },
    options: [
      { en: 'The CNCCFP', fr: 'La CNCCFP' },
      { en: 'The Ministry of the Interior', fr: 'Le ministère de l\'Intérieur' },
      { en: 'The Assemblée nationale', fr: 'L\'Assemblée nationale' },
      { en: 'The tax administration', fr: 'L\'administration fiscale' },
    ],
    correct: 0,
    explanation: {
      en: 'The Commission nationale des comptes de campagne et des financements politiques (CNCCFP) checks that candidates respected spending caps; approval conditions the reimbursement of campaign costs.',
      fr: 'La Commission nationale des comptes de campagne et des financements politiques (CNCCFP) vérifie le respect des plafonds de dépenses ; son approbation conditionne le remboursement des frais de campagne.',
    },
    guide: 'vie-politique',
  },
  {
    question: {
      en: 'What is a "cohabitation"?',
      fr: 'Qu\'est-ce qu\'une « cohabitation » ?',
    },
    options: [
      { en: 'Two ministers sharing one ministry', fr: 'Deux ministres partageant un même ministère' },
      { en: 'A President and a Government from opposing political sides', fr: 'Un Président et un Gouvernement de bords politiques opposés' },
      { en: 'A coalition of parties in the Senate', fr: 'Une coalition de partis au Sénat' },
      { en: 'The President living at Matignon', fr: 'Le Président logeant à Matignon' },
    ],
    correct: 1,
    explanation: {
      en: 'When the Assembly majority opposes the President, the President must appoint a Prime Minister from that majority: the Government then drives domestic policy, and the President\'s role narrows.',
      fr: 'Quand la majorité de l\'Assemblée est opposée au Président, celui-ci doit nommer un Premier ministre issu de cette majorité : le Gouvernement conduit alors la politique intérieure et le rôle du Président se réduit.',
    },
    guide: 'institutions',
  },
  {
    question: {
      en: 'In the official results, a blank vote (vote blanc) is…',
      fr: 'Dans les résultats officiels, un vote blanc est…',
    },
    options: [
      { en: 'Counted as a vote for the winner', fr: 'Compté comme un vote pour le vainqueur' },
      { en: 'The same thing as a spoiled ballot', fr: 'La même chose qu\'un vote nul' },
      { en: 'Counted separately, but not among the votes cast', fr: 'Compté à part, mais pas dans les suffrages exprimés' },
      { en: 'Forbidden', fr: 'Interdit' },
    ],
    correct: 2,
    explanation: {
      en: 'Blank votes are tallied and published separately from spoiled ballots, but they do not count as "suffrages exprimés" — so they do not affect the percentages of the candidates.',
      fr: 'Les votes blancs sont comptés et publiés séparément des votes nuls, mais ils n\'entrent pas dans les « suffrages exprimés » — ils ne modifient donc pas les pourcentages des candidats.',
    },
    guide: 'elections',
  },
  {
    question: {
      en: 'What can the Assemblée nationale do that the Sénat cannot?',
      fr: 'Que peut faire l\'Assemblée nationale que le Sénat ne peut pas faire ?',
    },
    options: [
      { en: 'Vote the laws', fr: 'Voter les lois' },
      { en: 'Overthrow the Government with a motion of no confidence', fr: 'Renverser le Gouvernement par une motion de censure' },
      { en: 'Question ministers', fr: 'Interroger les ministres' },
      { en: 'Amend the budget', fr: 'Amender le budget' },
    ],
    correct: 1,
    explanation: {
      en: 'Both chambers legislate and control the Government, but only the directly-elected Assembly can force it to resign — and only the Assembly can be dissolved by the President.',
      fr: 'Les deux chambres légifèrent et contrôlent le Gouvernement, mais seule l\'Assemblée, élue au suffrage direct, peut le contraindre à démissionner — et seule l\'Assemblée peut être dissoute par le Président.',
    },
    guide: 'institutions',
  },
  {
    question: {
      en: 'What are "ordonnances" (article 38)?',
      fr: 'Que sont les « ordonnances » (article 38) ?',
    },
    options: [
      { en: 'Court decisions', fr: 'Des décisions de justice' },
      { en: 'Medical prescriptions for ministers', fr: 'Des prescriptions médicales pour les ministres' },
      { en: 'Measures the Government takes in the domain of law, with Parliament\'s authorization', fr: 'Des mesures prises par le Gouvernement dans le domaine de la loi, avec l\'autorisation du Parlement' },
      { en: 'Senate regulations', fr: 'Des règlements du Sénat' },
    ],
    correct: 2,
    explanation: {
      en: 'Parliament can vote a law authorizing the Government to act by ordonnance in a defined area and for a limited time; ordonnances later need ratification by Parliament to gain full legal force.',
      fr: 'Le Parlement peut voter une loi d\'habilitation autorisant le Gouvernement à agir par ordonnance dans un domaine défini et pour une durée limitée ; les ordonnances doivent ensuite être ratifiées par le Parlement pour acquérir pleine valeur de loi.',
    },
    guide: 'lois',
  },
];

export default quizQuestions;
