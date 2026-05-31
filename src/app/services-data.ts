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
    desc: 'May hindi pagkakasundo? Nandito kami para lumaban para sa inyo — sa korte man o labas nito.',
    intro: 'Kapag hindi na kayo makaayos ng peaceful — may utang na hindi binabayaran, may kontratang nilabag, may property na pinaglalabanan — doon na kami papasok. Hindi kami natatakot pumunta sa korte para sa inyo, pero lagi rin naming tinatanong kung may mas mabilis at mas murang paraan para masolusyunan ang problema bago mag-file ng kaso.',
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
    whyUs: 'Hindi kami natatakot lumaban sa korte — pero alam namin kung kailan dapat lumaban at kung kailan mas mabuting mag-negotiate. Sa 25 taon namin, nakita na namin ang halos lahat ng uri ng civil case. Ang aming trabaho ay hindi lang manalo — kundi matiyak na ang pinakamabuting resulta para sa inyo, nang hindi nasasayang ang inyong oras at pera.',
  },
  {
    icon: Briefcase,
    slug: 'corporate-business-law',
    title: 'Corporate & Business Law',
    desc: 'Nagtatayo ng negosyo o may corporate legal concerns? Siguraduhing may tamang legal na pundasyon ka.',
    intro: 'Maraming negosyante ang nagsisimula nang hindi nag-iisip ng legal setup — tapos saka pa lang nagkaproblema kapag may kontrata nang lumapit. Hindi kami nagbibigay ng generic na advice. Tinitingnan namin ang inyong specific na negosyo at tinutulungan kayong protektahan ito — mula sa registrasyon hanggang sa mas complex na corporate issues.',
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
    whyUs: 'Kasama namin ang karamihan ng aming corporate clients mula pa noong unang araw nila. Ilang kumpanyang malaki ngayon ay nagsimula sa amin bilang isang-taong startup noon. Iyon ang nagpapatunay na ang tamang legal partner ay malaking bagay sa isang negosyo — hindi lang pag may problema.',
  },
  {
    icon: Shield,
    slug: 'family-law',
    title: 'Family Law',
    desc: 'Mahirap na ang sitwasyon — huwag na ninyong problemahin pa ang legal side. Bahala na kami.',
    intro: 'Alam namin na hindi madaling pag-usapan ang mga ganitong bagay. Mahirap na ito emotionally, at dagdag pa ang legal na proseso na hindi mo naiintindihan. Iyon mismo ang trabaho namin — para hindi na kayo nag-aalala sa papel at proseso. Kayo ang focus sa inyong sarili at pamilya, kami ang bahala sa lahat ng legal.',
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
    whyUs: 'Sa dulo, hindi lang ito isang legal case — ito ay tungkol sa inyong pamilya at kinabukasan. Kaya hindi kami nagmamadali, nakikinig kami, at tinitiyak na ang inyong desisyon ay informado. Maraming kliyente namin na nagpasalamat hindi lang dahil nanalo kami, kundi dahil naging mas maliwanag ang isipan nila pagkatapos ng consultation.',
  },
  {
    icon: Award,
    slug: 'labor-employment',
    title: 'Labor & Employment',
    desc: 'Tinanggal ka nang walang malinaw na dahilan? O hindi ka binabayaran ng tama? Ipaglalaban namin iyon.',
    intro: 'Pinagtatrabahuhan mo ng tapat ang isang kumpanya, tapos ganoon lang gagawin sa iyo? Hindi iyon tama — at may batas na nagpoprotekta sa iyo. Hindi lang kami nagtitiger-tiger sa NLRC. Nauunawaan namin kung paano ito gumagana, alam namin ang mga tricks ng mga employer, at alam namin kung paano mo makukuha ang tama mong bayad.',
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
    whyUs: 'Sa daan-daang NLRC cases na na-handle namin, halos lahat ng aming kliyente ay nag-aalangan pa pumunta sa abogado dahil akala nila mahal o matagal. Libre pa ang first consult — wala kayong mawawala sa pakikipag-usap. Pag sinabi namin na may kaso ka, ibig sabihin talaga may kaso ka.',
  },
  {
    icon: Briefcase,
    slug: 'real-estate-law',
    title: 'Real Estate Law',
    desc: 'Bago ka pumirma ng kahit anong dokumento sa property, pakipasok muna sa amin. Mahalaga ito.',
    intro: 'Property scams, fake titles, hidden liens — nangyayari ito, at madalas sa mga hindi nag-iingat. Ang isang property ay maaaring katipunan ng inyong ipon sa maraming taon — hindi dapat iyan ipagpaliban sa hula. Tinutulungan namin ang mga buyer, seller, at may-ari na matiyak na ligal at malinis ang bawat transaksyon.',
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
    whyUs: 'Ika nga, mas mura ang bayad sa abogado kaysa sa cost ng maling property transaction. Sa bawat deal, nag-iingat kami para sa inyo — tinitingnan ang title, sinusuri ang mga dokumento, at sinasabi sa inyo upfront kung may red flag. Hindi kami nagpapabaya sa detalye.',
  },
  {
    icon: Scale,
    slug: 'criminal-defense',
    title: 'Criminal Defense',
    desc: 'Criminal case? Huwag kang kumilos nang wala kaming kausap muna. Dito kami.',
    intro: 'Kapag may criminal case ka, natatakot ka — normal lang iyon. Pero ang takot ay hindi dapat mangibabaw sa iyong desisyon. Mabilis kaming gumalaw, 24/7 kami available para sa emergency, at alam namin kung ano ang dapat gawin sa unang ilang oras. Iyon ang pinaka-kritikal na oras sa isang criminal case.',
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
    whyUs: 'Nandito kami hindi para humusga — nandito kami para tulungan. Kahit anong kaso, kahit gaano kahirap ang sitwasyon, may karapatan kang sa magaling na depensa. Iyon ang pinaniniwalaan namin — at iyon ang gagawin namin para sa inyo.',
  },
];
