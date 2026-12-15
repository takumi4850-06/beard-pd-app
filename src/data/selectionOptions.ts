import type { FaceShape, HairStyleType } from '../types/diagnosis';

export interface FaceOptionItem {
  id: string;
  label: FaceShape;
  description: string;
}

export interface HairOptionItem {
  id: string;
  label: HairStyleType;
  description: string;
}

export const FACE_TYPE_OPTIONS: FaceOptionItem[] = [
  {
    id: 'square',
    label: 'スクエア型',
    description: 'エラやあごのラインがしっかりしており、男らしく骨格がはっきりした輪郭',
  },
  {
    id: 'round',
    label: '丸型',
    description: '縦横の比率が近く、頬やあご先に丸みのある柔らかな輪郭',
  },
  {
    id: 'inverted-triangle',
    label: '逆三角型',
    description: 'ハチ周りが広めであご先にかけてシャープに細くなる輪郭',
  },
  {
    id: 'long',
    label: '面長型',
    description: '横幅よりも縦のラインが長めで、大人っぽくすっきりした輪郭',
  },
];

export const HAIR_STYLE_OPTIONS: HairOptionItem[] = [
  {
    id: 'short',
    label: '短髪',
    description: 'おでこや耳周りがすっきり出た、清潔感・爽やかさのあるスタイル',
  },
  {
    id: 'center-part',
    label: 'センターパート',
    description: '前髪を中央付近で分け、縦のラインや大人っぽい抜け感が出るスタイル',
  },
  {
    id: 'mash',
    label: 'マッシュ',
    description: '前髪やサイドに丸み・重さを残した、柔らかく今っぽいスタイル',
  },
];