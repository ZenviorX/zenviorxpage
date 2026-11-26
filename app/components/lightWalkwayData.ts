export type GalleryPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type GalleryItem = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  note: string;
  photo: GalleryPhoto;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "campus-afterglow",
    number: "01",
    title: "停驻",
    subtitle: "Stillness",
    note: "光落下来的时候，普通的一刻也有了被保存的理由。",
    photo: {
      src: "/images/gallery1.jpg",
      alt: "摄影作品《停驻》",
      width: 1600,
      height: 1067,
    },
  },
  {
    id: "wind-over-bridge",
    number: "02",
    title: "经过",
    subtitle: "Passing By",
    note: "风、路与视线短暂交会，随后又各自向前。",
    photo: {
      src: "/images/gallery2.jpg",
      alt: "摄影作品《经过》",
      width: 1600,
      height: 1067,
    },
  },
  {
    id: "lamps-coming-down",
    number: "03",
    title: "入夜",
    subtitle: "Nightfall",
    note: "白昼退去之后，微弱的亮处开始成为画面的中心。",
    photo: {
      src: "/images/gallery3.jpg",
      alt: "摄影作品《入夜》",
      width: 1600,
      height: 1067,
    },
  },
  {
    id: "turning-blue",
    number: "04",
    title: "蓝调",
    subtitle: "Blue Hour",
    note: "天色改变得很慢，只有相机记住了那一小段过渡。",
    photo: {
      src: "/images/gallery4.jpg",
      alt: "摄影作品《蓝调》",
      width: 1600,
      height: 1067,
    },
  },
  {
    id: "corner-scenery",
    number: "05",
    title: "转角",
    subtitle: "Around the Corner",
    note: "值得看见的风景，有时只藏在一次不经意的回头里。",
    photo: {
      src: "/images/gallery5.jpg",
      alt: "摄影作品《转角》",
      width: 1067,
      height: 1600,
    },
  },
];

export function getGalleryItem(id: string) {
  return galleryItems.find((item) => item.id === id);
}
