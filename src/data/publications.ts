import type { Publication, PubType } from '../types';

export const PUBS: Publication[] = [
  {
    id: 'c4', type: 'Conference', year: '2027',
    title: 'SCAPE: Condition-Checked Story Graphs for Interactive Video World Models',
    authors: 'Chanyeong Lim*, Sumin Lee*, Eunji Lee*, Hyuk-Jae Lee, Nam-Joon Kim†',
    venue: 'IEEE ICCE 2027 · Oral presentation',
    note: 'Co-first author · Equal contribution',
    href: 'https://arxiv.org/abs/2611.40523',
  },
  {
    id: 'c3', type: 'Conference', year: '2026',
    title: 'From Complete Scanpaths to Finding-Level Gaze Targets in Chest Radiography: Structured Cues and Learned Reweighting',
    authors: 'Sumin Lee*, Hyunsu Go*, Subeen Lee, Kyeonghun Kim, Nam-Joon Kim†',
    venue: 'IEEE MedAI 2026 · Oral presentation',
    note: 'First author · Equal contribution',
    href: 'https://arxiv.org/abs/2611.40582',
  },
  {
    id: 'c2', type: 'Conference', year: '2026',
    title: '3D Tactile Display for Non-visual Color Perception',
    authors: 'Sumin Lee*, Yehyeon Park*',
    venue: 'Proceedings of HCI Korea 2026',
    note: 'First author · Equal contribution',
    href: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12746013',
  },
  {
    id: 'p1', type: 'Preprint', year: '2025',
    title: 'MATHENA: Mamba-based Architectural Tooth Hierarchical Estimator and Holistic Evaluation Network for Anatomy',
    authors: 'Kyeonghun Kim, Jaehyung Park, Youngung Han, ..., Sumin Lee, ..., Nam-Joon Kim†',
    venue: 'Under review',
    note: 'Co-author',
    href: 'https://arxiv.org/abs/2604.00537',
  },
  {
    id: 'c1', type: 'Conference', year: '2024',
    title: 'Memory and Spatial Patterns in Long-Term Time Series of River Discharge and Water Quality Parameters Using Fractal Theory',
    authors: 'Eunpyo Lee, Jungsoo Woo, Sumin Lee, Soyun Ihn, Soohyun Yang†',
    venue: 'KSCE 2024 Convention',
    note: 'Co-author',
    href: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12088233',
  },
];

export const PUB_TYPE_STYLE: Record<PubType, { text: string }> = {
  Conference: { text: 'var(--pink)' },
  Preprint:   { text: 'var(--peach)' },
};
