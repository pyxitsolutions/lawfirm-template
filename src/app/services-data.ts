import { Scale, Award, Shield, Briefcase } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Service {
  icon: LucideIcon;
  slug: string;
  title: string;
  desc: string;
  intro: string;
  handles: string[];
  whyUs: string;
}

export const services: Service[] = [
  {
    icon: Scale,
    slug: 'civil-litigation',
    title: 'Civil Litigation',
    desc: 'Expert representation sa court cases - from simple claims to complex litigation. Experienced kami sa lahat ng civil disputes.',
    intro: 'Ang Civil Litigation ay sumasaklaw sa lahat ng hindi kriminal na legal na hindi pagkakasundo sa pagitan ng mga indibidwal, kumpanya, o organisasyon. Ang aming team ay may malawak na karanasan sa pagharap ng mga kaso sa bawat antas ng korte — mula sa Municipal Trial Court hanggang sa Supreme Court ng Pilipinas.',
    handles: [
      'Collection cases at money claims',
      'Breach of contract disputes',
      'Property and ownership disputes',
      'Damages and injury claims',
      'Appeals sa Court of Appeals at Supreme Court',
      'Injunctions at restraining orders',
      'Specific performance cases',
      'Partition at quieting of title',
    ],
    whyUs: 'Sa loob ng 25+ taon, nag-handle na kami ng libu-libong civil cases. Ang aming systematic na approach — mula sa meticulous na case preparation hanggang sa aggressive na court representation — ay nagbibigay sa amin ng mataas na rate ng tagumpay para sa aming mga kliyente.',
  },
  {
    icon: Briefcase,
    slug: 'corporate-business-law',
    title: 'Corporate & Business Law',
    desc: 'Business formation, contracts, compliance, at legal advice para sa inyong company. Full support for entrepreneurs and corporations.',
    intro: 'Tinutulungan namin ang mga negosyante at korporasyon na mabuo, mapamahalaan, at maprotektahan ang kanilang negosyo. Mula sa pagpaparehistro hanggang sa complex na corporate transactions, nandito kami sa bawat hakbang ng inyong business journey.',
    handles: [
      'Business registration at incorporation (SEC, DTI, LGU)',
      'Drafting at review ng contracts at agreements',
      'Corporate governance at compliance',
      'Mergers, acquisitions, at joint ventures',
      'Intellectual property protection',
      'SEC at regulatory filings',
      'Shareholder disputes at corporate litigation',
      'Due diligence para sa business transactions',
    ],
    whyUs: 'Ang aming corporate law team ay nagtatrabaho kasabay ng mga accountant at financial advisors para maibigay ang komprehensibong business legal support. Nauunawaan namin ang business landscape ng Pilipinas at tinitiyak na ang inyong negosyo ay protektado sa lahat ng aspeto.',
  },
  {
    icon: Shield,
    slug: 'family-law',
    title: 'Family Law',
    desc: 'Annulment, custody, adoption, and other family matters handled with care. Sensitive approach sa delicate family issues.',
    intro: 'Nauunawaan namin na ang mga usaping pampamilya ay kabilang sa pinaka-sensitibong sitwasyon sa buhay. Ang aming mga abogado ay nagbibigay ng compassionate at propesyonal na serbisyo para tulungan kayo sa mahirap na panahon, tinitiyak na ang inyong karapatan at ang kapakanan ng inyong pamilya ay napoprotektahan.',
    handles: [
      'Annulment at declaration of nullity of marriage',
      'Legal separation',
      'Child custody, support, at visitation rights',
      'Adoption proceedings',
      'Protection orders (VAWC / RA 9262)',
      'Estate planning at last will and testament',
      'Guardianship proceedings',
      'Recognition ng foreign divorce',
    ],
    whyUs: 'Ang aming family law attorneys ay sinanay na harapin ang mga emosyonal na kaso nang may dignidad at respeto. Nagbibigay kami ng realistic na expectations, transparent na timeline, at laging naririto para sagutin ang inyong mga katanungan sa buong proseso.',
  },
  {
    icon: Award,
    slug: 'labor-employment',
    title: 'Labor & Employment',
    desc: 'Illegal dismissal, labor disputes, employee rights. Experienced sa NLRC cases at labor arbitration proceedings.',
    intro: 'Ipinaglalaban namin ang mga karapatan ng mga manggagawa at nagbibigay rin ng legal na gabay sa mga employer. Mayroon kaming malalim na kaalaman sa Labor Code ng Pilipinas at sa mga proseso sa NLRC, DOLE, at iba pang labor tribunals.',
    handles: [
      'Illegal dismissal at reinstatement cases',
      'Unpaid wages, benefits, at 13th month pay claims',
      'NLRC at DOLE proceedings',
      'Labor arbitration at mediation',
      'Employee contracts at HR policies review',
      'Constructive dismissal cases',
      'Occupational safety at health compliance',
      'Union at collective bargaining issues',
    ],
    whyUs: 'Ang aming labor law team ay may proven track record sa NLRC — nanalo kami sa daan-daang illegal dismissal at money claims cases. Para sa mga employer, tinutulungan namin kayong maiwasan ang labor disputes sa pamamagitan ng proper documentation at compliant na HR practices.',
  },
  {
    icon: Briefcase,
    slug: 'real-estate-law',
    title: 'Real Estate Law',
    desc: 'Property transactions, land titles, disputes. Complete assistance from buying to selling, including property litigation.',
    intro: 'Ang real estate ay isa sa pinakamahalagang investment ng isang Pilipino. Tinitiyak namin na ang bawat transaksyon ay ligal, malinis, at protektado ang inyong interes — bilang buyer, seller, o may-ari ng property.',
    handles: [
      'Due diligence at title verification',
      'Deed of Sale at transfer ng titulo (TCT/CCT)',
      'Ejectment at unlawful detainer cases',
      'Land registration at cadastral proceedings',
      'Property disputes at boundary issues',
      'Foreclosure at right of redemption',
      'Lease agreements at landlord-tenant disputes',
      'Condominium at subdivision law compliance',
    ],
    whyUs: 'Sa bawat property transaction, nagko-conduct kami ng thorough na title search at due diligence para matiyak na walang hidden liens o encumbrances. Ang aming real estate team ay may malalim na kaalaman sa LRA, Registry of Deeds, at iba pang government agencies.',
  },
  {
    icon: Scale,
    slug: 'criminal-defense',
    title: 'Criminal Defense',
    desc: 'Strong defense sa criminal cases - from light offenses to serious crimes. Aggressive representation para protektahan ang inyong freedom.',
    intro: 'Sa harap ng criminal charges, mahalaga ang tamang legal na representasyon. Ang aming criminal defense team ay agresibo at dedikado sa pagprotekta ng inyong kalayaan at karapatan sa loob ng proseso ng hustisya — mula sa imbestigasyon hanggang sa final judgment.',
    handles: [
      'Bail applications at hearings',
      'Arraignment at pre-trial representation',
      'Full trial defense',
      'Drug cases (RA 9165 / Comprehensive Dangerous Drugs Act)',
      'Cybercrime at online fraud cases (RA 10175)',
      'Estafa at other property crimes',
      'Appeals at post-conviction remedies',
      'Preliminary investigation representation',
    ],
    whyUs: 'Naniniwala kami na ang bawat tao ay may karapatang sa maayos na proseso ng batas. Ang aming criminal defense lawyers ay mabilis, agresibo, at available 24/7 para sa emergency na criminal cases. Gagawin namin ang lahat para protektahan ang inyong kalayaan at pangalan.',
  },
];
