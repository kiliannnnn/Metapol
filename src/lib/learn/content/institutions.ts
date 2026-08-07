import type { LearnArticle } from '@/lib/learn/types';

export const institutions: LearnArticle = {
  slug: 'institutions',
  emoji: '🏛️',
  title: {
    en: 'The institutions of the Fifth Republic',
    fr: 'Les institutions de la Ve République',
  },
  summary: {
    en: 'Who does what in French politics? A simple tour of the President, the Government, the Parliament and the courts, and how they keep each other in check.',
    fr: 'Qui fait quoi dans la politique française ? Un tour d\'horizon simple du Président, du Gouvernement, du Parlement et des juges, et de la manière dont ils s\'équilibrent.',
  },
  sections: [
    {
      kind: 'text',
      title: {
        en: 'One Constitution, several powers',
        fr: 'Une Constitution, plusieurs pouvoirs',
      },
      body: {
        en: 'France has been a republic organised by the Constitution of 1958, known as the Fifth Republic. This text is the rulebook of French political life. It says who holds power, how they get it, and what limits apply to them.\n\nThe core idea is the separation of powers. The executive power (the President and the Government) decides and applies policy. The legislative power (the Parliament) writes and votes the laws. The judicial authority (the courts) applies the law to concrete cases, independently of the other two.\n\nNo institution can do whatever it wants. Each one is watched and balanced by the others. The rest of this article looks at each of them in turn.',
        fr: 'Depuis 1958, la France vit sous la Constitution de la Ve République. Ce texte est la règle du jeu de la vie politique française. Il dit qui détient le pouvoir, comment on l\'obtient et quelles limites s\'imposent à chacun.\n\nL\'idée centrale est la séparation des pouvoirs. Le pouvoir exécutif (le Président et le Gouvernement) décide et applique la politique du pays. Le pouvoir législatif (le Parlement) écrit et vote les lois. L\'autorité judiciaire (les tribunaux) applique la loi aux cas concrets, indépendamment des deux autres.\n\nAucune institution ne peut agir sans contrôle. Chacune est surveillée et équilibrée par les autres. La suite de cet article les présente une par une.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'The President of the Republic',
        fr: 'Le Président de la République',
      },
      body: {
        en: 'The President is the head of state. He or she is elected directly by the citizens for a five-year term, renewable once in a row. The President appoints the Prime Minister, chairs the Council of Ministers, promulgates the laws, is the head of the armed forces and represents France abroad.\n\nThe President also holds two exceptional tools. First, the power to dissolve the National Assembly: this ends the deputies\' term early and sends voters back to the polls. Second, Article 16 of the Constitution: in a grave crisis that threatens the institutions, the President may temporarily take extraordinary powers, under conditions and controls set by the Constitution. Article 16 has been used only once, in 1961.\n\nIn daily life, the President sets the broad direction, while the Government runs the country\'s administration. The balance between the two depends a lot on whether the President\'s supporters hold a majority in the National Assembly.',
        fr: 'Le Président de la République est le chef de l\'État. Il est élu directement par les citoyens pour un mandat de cinq ans, renouvelable une fois de suite. Il nomme le Premier ministre, préside le Conseil des ministres, promulgue les lois, est le chef des armées et représente la France à l\'étranger.\n\nLe Président dispose aussi de deux outils exceptionnels. D\'abord, le droit de dissoudre l\'Assemblée nationale : cela met fin au mandat des députés avant son terme et renvoie les électeurs aux urnes. Ensuite, l\'article 16 de la Constitution : en cas de crise grave menaçant les institutions, le Président peut prendre temporairement des pouvoirs exceptionnels, dans des conditions et sous des contrôles prévus par la Constitution. L\'article 16 n\'a été utilisé qu\'une seule fois, en 1961.\n\nAu quotidien, le Président fixe les grandes orientations, tandis que le Gouvernement dirige l\'administration du pays. L\'équilibre entre les deux dépend beaucoup de la présence, ou non, d\'une majorité favorable au Président à l\'Assemblée nationale.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'The Government and the Prime Minister',
        fr: 'Le Gouvernement et le Premier ministre',
      },
      body: {
        en: 'The Government conducts the nation\'s policy. It is led by the Prime Minister, who is appointed by the President. The Prime Minister then proposes the other ministers, whom the President appoints.\n\nThe Government has the administration at its service: ministries, prefectures, public services. It prepares most bills, writes the decrees that make laws work in practice, and manages the state budget.\n\nA key rule: the Government is responsible before Parliament. The National Assembly can force the whole Government to resign by voting a motion of no confidence (motion de censure). This is why a Government always needs to be at least tolerated by a majority of deputies.',
        fr: 'Le Gouvernement détermine et conduit la politique de la nation. Il est dirigé par le Premier ministre, nommé par le Président de la République. Le Premier ministre propose ensuite les autres ministres, que le Président nomme.\n\nLe Gouvernement a l\'administration à son service : ministères, préfectures, services publics. Il prépare la plupart des projets de loi, rédige les décrets qui rendent les lois applicables en pratique et gère le budget de l\'État.\n\nUne règle essentielle : le Gouvernement est responsable devant le Parlement. L\'Assemblée nationale peut le contraindre à démissionner en votant une motion de censure. C\'est pourquoi un Gouvernement doit toujours être au moins toléré par une majorité de députés.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'The Parliament: Assembly and Senate',
        fr: 'Le Parlement : Assemblée et Sénat',
      },
      body: {
        en: 'The French Parliament has two chambers. The National Assembly (Assemblée nationale) counts 577 deputies, elected directly by citizens for five years, one per constituency. The Senate (Sénat) counts 348 senators, elected for six years by an electoral college of local elected officials, and renewed by half every three years.\n\nBoth chambers examine, amend and vote the laws, and both keep watch over the Government through questions and inquiry committees. But their roles differ. The Assembly, elected directly, has the last word when the two chambers disagree on a bill, and it alone can overthrow the Government. The Senate represents the territories, especially local governments, and acts as a chamber of reflection and revision.\n\nA bill usually travels back and forth between the two chambers, a process called the navette, until they agree on the same text.',
        fr: 'Le Parlement français compte deux chambres. L\'Assemblée nationale réunit 577 députés, élus directement par les citoyens pour cinq ans, à raison d\'un par circonscription. Le Sénat réunit 348 sénateurs, élus pour six ans par un collège de grands électeurs composé d\'élus locaux, et renouvelés par moitié tous les trois ans.\n\nLes deux chambres examinent, amendent et votent les lois, et toutes deux contrôlent le Gouvernement grâce aux questions et aux commissions d\'enquête. Mais leurs rôles diffèrent. L\'Assemblée, élue au suffrage direct, a le dernier mot en cas de désaccord sur un texte, et elle seule peut renverser le Gouvernement. Le Sénat représente les territoires, en particulier les collectivités locales, et joue le rôle de chambre de réflexion et de révision.\n\nUn texte de loi fait généralement des allers-retours entre les deux chambres, un processus appelé la navette, jusqu\'à ce qu\'elles s\'accordent sur une version commune.',
      },
    },
    {
      kind: 'facts',
      title: {
        en: 'Key figures',
        fr: 'Chiffres clés',
      },
      items: [
        {
          label: { en: 'Deputies in the National Assembly', fr: 'Députés à l\'Assemblée nationale' },
          value: { en: '577', fr: '577' },
        },
        {
          label: { en: 'Senators in the Senate', fr: 'Sénateurs au Sénat' },
          value: { en: '348', fr: '348' },
        },
        {
          label: { en: 'Presidential term', fr: 'Mandat présidentiel' },
          value: { en: '5 years, renewable once in a row', fr: '5 ans, renouvelable une fois de suite' },
        },
        {
          label: { en: 'Deputies\' term', fr: 'Mandat des députés' },
          value: { en: '5 years (unless the Assembly is dissolved)', fr: '5 ans (sauf dissolution de l\'Assemblée)' },
        },
        {
          label: { en: 'Senators\' term', fr: 'Mandat des sénateurs' },
          value: { en: '6 years, half renewed every 3 years', fr: '6 ans, renouvelés par moitié tous les 3 ans' },
        },
        {
          label: { en: 'Members of the Constitutional Council', fr: 'Membres du Conseil constitutionnel' },
          value: { en: '9, appointed for 9 years', fr: '9, nommés pour 9 ans' },
        },
      ],
    },
    {
      kind: 'text',
      title: {
        en: 'The Constitutional Council and the courts',
        fr: 'Le Conseil constitutionnel et la justice',
      },
      body: {
        en: 'The Constitutional Council (Conseil constitutionnel) checks that laws respect the Constitution. It has nine members appointed for nine years, one third every three years, by the President of the Republic and the presidents of the two chambers. It can strike down a law, before or after it enters into force, if the law violates constitutional rights and principles. It also supervises the main national elections and proclaims their official results.\n\nThe justice system is independent from the President, the Government and the Parliament. Judges decide cases according to the law, not according to political instructions. The Constitution makes the President the guarantor of this independence, assisted by a dedicated body, the Conseil supérieur de la magistrature.\n\nThis independence protects every citizen: whoever is in power, the same law applies to everyone and disputes are settled by impartial courts.',
        fr: 'Le Conseil constitutionnel vérifie que les lois respectent la Constitution. Il compte neuf membres nommés pour neuf ans, renouvelés par tiers tous les trois ans, par le Président de la République et les présidents des deux chambres. Il peut censurer une loi, avant ou après son entrée en vigueur, si elle viole les droits et principes constitutionnels. Il veille aussi à la régularité des grandes élections nationales et en proclame les résultats officiels.\n\nLa justice est indépendante du Président, du Gouvernement et du Parlement. Les juges tranchent les affaires selon la loi, et non selon des consignes politiques. La Constitution fait du Président le garant de cette indépendance, avec l\'appui d\'un organe dédié, le Conseil supérieur de la magistrature.\n\nCette indépendance protège chaque citoyen : quel que soit le pouvoir en place, la même loi s\'applique à tous et les litiges sont tranchés par des tribunaux impartiaux.',
      },
    },
    {
      kind: 'text',
      title: {
        en: 'How the powers balance each other',
        fr: 'Comment les pouvoirs s\'équilibrent',
      },
      body: {
        en: 'The Constitution gives each power a way to check the others. The National Assembly can vote a motion of no confidence: if an absolute majority of deputies (289 out of 577) adopts it, the Government must resign. In the other direction, the President can dissolve the Assembly and call new legislative elections.\n\nA much-discussed tool is Article 49, paragraph 3, often called the 49.3. It lets the Government pass a bill without a final vote, by staking its own survival on the text. Deputies can respond by filing a motion of no confidence: if the motion passes, the bill is rejected and the Government falls; if it fails, the bill is adopted.\n\nAdd the Constitutional Council, which can strike down laws, and independent courts, and you get a system where every power has a counter-power. That is the everyday meaning of checks and balances in the Fifth Republic.',
        fr: 'La Constitution donne à chaque pouvoir un moyen de contrôler les autres. L\'Assemblée nationale peut voter une motion de censure : si la majorité absolue des députés (289 sur 577) l\'adopte, le Gouvernement doit démissionner. En sens inverse, le Président peut dissoudre l\'Assemblée et convoquer de nouvelles élections législatives.\n\nUn outil très commenté est l\'article 49, alinéa 3, souvent appelé le 49.3. Il permet au Gouvernement de faire adopter un texte sans vote final, en engageant sa propre survie sur ce texte. Les députés peuvent répliquer en déposant une motion de censure : si elle est adoptée, le texte est rejeté et le Gouvernement tombe ; si elle échoue, le texte est adopté.\n\nAjoutez le Conseil constitutionnel, qui peut censurer les lois, et une justice indépendante : chaque pouvoir a ainsi son contre-pouvoir. C\'est le sens concret de l\'équilibre des pouvoirs sous la Ve République.',
      },
    },
    {
      kind: 'datasets',
      title: {
        en: 'Explore the data',
        fr: 'Explorer les données',
      },
      intro: {
        en: 'The institutions publish open data about their work. Search data.gouv.fr to see it for yourself.',
        fr: 'Les institutions publient des données ouvertes sur leur activité. Cherchez sur data.gouv.fr pour les consulter vous-même.',
      },
      queries: [
        {
          label: { en: 'National Assembly open data', fr: 'Open data de l\'Assemblée nationale' },
          query: 'assemblée nationale',
        },
        {
          label: { en: 'Senate open data', fr: 'Open data du Sénat' },
          query: 'sénat',
        },
        {
          label: { en: 'Constitutional Council decisions', fr: 'Décisions du Conseil constitutionnel' },
          query: 'conseil constitutionnel',
        },
      ],
    },
  ],
};
