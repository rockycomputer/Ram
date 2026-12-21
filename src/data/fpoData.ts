export interface ProduceItem {
  id: 'wheat' | 'millet' | 'pulses';
  kicker: string;
  title: string;
  summary: string;
  packaging: string;
  minOrderLabel: string;
  minOrderMt: number;
  imageUrl: string;
  imageAlt: string;
  seasonWindow: string;
  moistureSpec: string;
  gradingNote: string;
  dispatchHub: string;
}

export interface DirectorRecord {
  name: string;
  din: string;
}

export interface ProvenanceMetric {
  value: string;
  label: string;
  isMono?: boolean;
  copyableValue?: string;
}

export interface InquiryRecord {
  referenceId: string;
  buyerName: string;
  email: string;
  commodityId: ProduceItem['id'];
  commodityTitle: string;
  quantityMt: number;
  submittedAt: string;
}

export const FPO_INFO = {
  shortName: 'Jwalipuram Samradh',
  subtitle: 'Mahila Kisan Producer Co. Ltd.',
  fullName: 'Jwalipuram Samradh Mahila Kisan Producer Company Limited',
  tagline: 'Empowerment · Prosperity · Sustainability',
  clusterLabel: 'Niwas Cluster · Mandla District',
  address: 'C/O Maa Bhawani Mahila, Gram Hathitara, Niwas, Mandla, Madhya Pradesh – 481885',
  footerAddress: 'Gram Hathitara, Niwas, Mandla, Madhya Pradesh – 481885',
  cin: 'U01400MP2022PTC063663',
  email: 'mpsrlmnafpo@gmail.com',
  crestUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDTYNhmv9xegQNS07PK2NSXG7BGCRe16vkHpU6iTgD1jFuJMJxBWWaoFQCqidDYkCR_wtAppzNILlkrjDxygK9RvqWXDdJPS3HAMtIyMNNTx2-NPPE8bVsZxMg-ooP0BgRlSiTJIopc1feaO_sW-mJowD5KfVKoxdwzrgKyrKuXfe42BkWKp-mbC4Nj_ZDqITGQ2nBNDPtOlEfybMcXar9XaBOio-17rRyaNr167rK-nmg63K43EBPPBpc',
  heroBannerUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrCd0IEMz5EYAkrXwW3qOu74yOoPersAIyUFSPhk4-U5r8fGK7n-mzM5UTfR58d7SXDgNXMo2ffdMNFKPqTKCpFr698C5WnktdUlZa5hQv1tHBLtHYSaH1uNVpY50TYqP2rDl8nzMKtEygAxM0XZx7NFbfrbwFp3NihYyrQxbZzipYH0S8WmyABV3LaBhePJiISD6HwSoF0NP_13Pq243JHptzg7q2cjiB2r2duqjt9uJ-3FK5xXRZIJJJjtArY',
} as const;

export const PROVENANCE_METRICS: ProvenanceMetric[] = [
  {
    value: 'Dec 2022',
    label: 'Incorporated in Mandla, MP',
  },
  {
    value: '5 Directors',
    label: '100% Women Farmer Board',
  },
  {
    value: '₹15.0 Lac',
    label: 'Authorized Share Capital',
  },
  {
    value: 'U01400MP2022PTC063663',
    label: 'MCA Registered FPO CIN',
    isMono: true,
    copyableValue: 'U01400MP2022PTC063663',
  },
];

export const PRODUCE_ITEMS: ProduceItem[] = [
  {
    id: 'wheat',
    kicker: 'Rabi Harvest · Grade A',
    title: 'Sharbati & Milling Wheat',
    summary:
      'Sun-ripened, machine-cleaned whole wheat grains aggregated from Niwas cluster farms.',
    packaging: '50 kg PP Bags',
    minOrderLabel: 'Min. 5 MT',
    minOrderMt: 5,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCYODeTYXdDYa9EraTkVcAG0n5MD8zeDuvZ80mIehlwd_hgNX4LLHzsfb79a2EN_s-Yl-TC8-kzKbz9IXUdm6qbQ5FT2KT-gTVL77ZJa2djkZ73eaN5FHFG2xPCCUx1Y_2uzN_ojSmwmASkKIHIECevR7RAlI_iPul1hIliHu60K0REEkpyuVp8kdtaPLcnW_2mBjFGVdizCoCkD4bbxDf9ejwZ-eX3_rL31xLVfo_P4GBS5NqvMzJPMwhPzHWOyto',
    imageAlt: 'Golden Sharbati wheat grains in a bamboo basket',
    seasonWindow: 'March – June (Rabi Cycle)',
    moistureSpec: 'Up to 12% moisture, cluster-checked',
    gradingNote: 'Machine-cleaned whole grain sorted for milling consistency and low foreign matter.',
    dispatchHub: 'Niwas Aggregation Center, Mandla',
  },
  {
    id: 'millet',
    kicker: 'Tribal Cluster · Rain-Fed',
    title: 'Kodo & Kutki Millets',
    summary:
      'Nutrient-dense indigenous minor millets cultivated in Mandla without synthetic inputs.',
    packaging: '25 kg / 50 kg',
    minOrderLabel: 'Min. 2 MT',
    minOrderMt: 2,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC1so18b5Eqjb_IMtYKFyohkssgbEw_ylXYlRMZJD4XRmn44mRzL_lgPfuvf2jQuzonZtlhaLegBwRPKaXANSMGbpipBK85A4buS0qjIxcuUQgLJKKdAsJMkCzbp6U3y_rc9n1pWQE7FBIkcTJPEbhprxy-hWUxLEW-8fSO0HJEXZgfTXqa_EMW00XUMvWlNJUo-hGqB8lH_vHhUuJfr0IEtZlxRI7eAJunYXJqhcRH3cTx_UJuxGOhhRdoB-k',
    imageAlt: 'Indigenous Kodo and Kutki millet grains in earthen bowls',
    seasonWindow: 'October – January (Kharif Cycle)',
    moistureSpec: 'Up to 11.5% moisture, sun-dried',
    gradingNote: 'Unpolished rain-fed lots aggregated directly from tribal smallholder clusters.',
    dispatchHub: 'Gram Hathitara Hub, Niwas',
  },
  {
    id: 'pulses',
    kicker: 'Pulses & Oilseeds',
    title: 'Desi Chana & Mustard',
    summary:
      'Graded Bengal gram and high-oil-content mustard seeds sorted for wholesale dispatch.',
    packaging: '50 kg Jute Bags',
    minOrderLabel: 'Min. 3 MT',
    minOrderMt: 3,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCjSKjaLDfG2XUoEX1pCtjOCg_w7YyLgHvFBaL6jd0N0Uc6RznT9ejwW4-6gscTF8pjWqb0jqW2NlviumsBm6nw3H1ymq1J9K7u-p5R4F1w55mUvay2bUl4h1JRufgygiPXgbkdzJhUHeNt3T4-L3VA2UfAN_dgvB_Jb4zH0ME_q-gE8HaZOCqe5BmsVgKXBWncP1dklEWzCl8RfmN0LGtuTEi7yK1hmAdK7cPPA9vQFybH5V6TA08g_ofm8Jbu',
    imageAlt: 'Bengal gram chana and mustard seeds in burlap sack',
    seasonWindow: 'February – May (Rabi Cycle)',
    moistureSpec: 'Up to 10–12% moisture, lot-verified',
    gradingNote: 'Uniformly sized Bengal gram and cleaned oilseeds packed in breathable jute sacks.',
    dispatchHub: 'Niwas Aggregation Center, Mandla',
  },
];

export const BOARD_DIRECTORS: DirectorRecord[] = [
  { name: 'Anusuiya', din: '09814303' },
  { name: 'Janki Bai', din: '09814304' },
  { name: 'Maltee Maravi', din: '09814305' },
  { name: 'Meena Sarote', din: '09814306' },
  { name: 'Radha Marko', din: '09814307' },
];

export const NAV_LINKS = [
  { href: '#collective', label: 'Our Collective' },
  { href: '#harvest', label: 'Harvest Produce' },
  { href: '#leadership', label: 'Leadership' },
  { href: '#inquiry', label: 'Bulk Inquiry' },
] as const;
