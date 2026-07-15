export type WalkwayPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type WalkwayAlbum = {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  year: string;
  desc: string;
  location?: string;
  cover: WalkwayPhoto;
  photos: WalkwayPhoto[];
};

export const walkwayAlbums: WalkwayAlbum[] = [
  {
    id: "campus-afterglow",
    title: "校道余光",
    subtitle: "Campus Afterglow",
    date: "2026.04",
    year: "2026",
    desc: "把熟悉的校园、街口和天色收进同一条视觉路径，让日常场景被重新看见。",
    location: "山东大学",
    cover: {
      src: "/images/gallery1.jpg",
      alt: "山东大学校园道路与傍晚余光",
      width: 1600,
      height: 1067,
    },
    photos: [
      {
        src: "/images/gallery1.jpg",
        alt: "山东大学校园道路与傍晚余光",
        width: 1600,
        height: 1067,
        caption: "熟悉的道路在傍晚光线中呈现出新的层次。",
      },
    ],
  },
  {
    id: "wind-over-bridge",
    title: "风从桥面经过",
    subtitle: "Wind over Bridge",
    date: "2026.03",
    year: "2026",
    desc: "偏冷、偏静的一组画面，更多关注留白、空气感和城市边缘的秩序。",
    location: "城市边缘",
    cover: {
      src: "/images/gallery2.jpg",
      alt: "桥面与城市边缘的冷色风景",
      width: 1600,
      height: 1067,
    },
    photos: [
      {
        src: "/images/gallery2.jpg",
        alt: "桥面与城市边缘的冷色风景",
        width: 1600,
        height: 1067,
        caption: "桥面、风与远处建筑共同构成安静的画面。",
      },
    ],
  },
  {
    id: "lamps-coming-down",
    title: "晚灯落下来",
    subtitle: "When Lamps Fall",
    date: "2026.02",
    year: "2026",
    desc: "把傍晚灯光放进更安静的画面里，让夜景的节奏比白天更慢。",
    location: "夜景街道",
    cover: {
      src: "/images/gallery3.jpg",
      alt: "夜色中逐渐亮起的街灯",
      width: 1600,
      height: 1067,
    },
    photos: [
      {
        src: "/images/gallery3.jpg",
        alt: "夜色中逐渐亮起的街灯",
        width: 1600,
        height: 1067,
        caption: "灯光在夜色里逐渐成为画面的主体。",
      },
    ],
  },
  {
    id: "turning-blue",
    title: "远处正在变蓝",
    subtitle: "Turning Blue",
    date: "2025.12",
    year: "2025",
    desc: "记录天色从亮到暗的过渡，让连续的观看过程像行走时不断变化的视线。",
    location: "冬季傍晚",
    cover: {
      src: "/images/gallery4.jpg",
      alt: "冬季傍晚逐渐变蓝的天空",
      width: 1600,
      height: 1067,
    },
    photos: [
      {
        src: "/images/gallery4.jpg",
        alt: "冬季傍晚逐渐变蓝的天空",
        width: 1600,
        height: 1067,
        caption: "冬季的蓝调时刻短暂而克制。",
      },
    ],
  },
  {
    id: "corner-scenery",
    title: "风景停在拐角",
    subtitle: "Corner Light",
    date: "2025.10",
    year: "2025",
    desc: "收集不显眼的街角与路口，它们不是最醒目的风景，却适合被慢慢观看。",
    location: "街角与路口",
    cover: {
      src: "/images/gallery5.jpg",
      alt: "街角与路口中的日常风景",
      width: 1600,
      height: 1067,
    },
    photos: [
      {
        src: "/images/gallery5.jpg",
        alt: "街角与路口中的日常风景",
        width: 1600,
        height: 1067,
        caption: "不显眼的转角也会留下值得记录的光线。",
      },
    ],
  },
];

export const walkwayTimeline = walkwayAlbums.map((album) => ({
  date: album.date,
  title: album.title,
  note: album.desc,
}));

export function getWalkwayAlbum(id: string) {
  return walkwayAlbums.find((album) => album.id === id);
}
