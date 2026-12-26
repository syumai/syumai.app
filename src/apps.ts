export type App = {
  name: string;
  url: `https://${string}`;
  thumbnail: `/${string}`;
  description: string;
  preview?: "wordmark";
};

export const apps: App[] = [
  {
    name: "Runison",
    url: "https://runison.syumai.app/",
    thumbnail: "/runison.png",
    description: "みんなでコードを書いて実行できる",
  },
  {
    name: "wakuwaku",
    url: "https://wakuwaku.syumai.app/",
    thumbnail: "/wakuwaku.svg",
    description: "OBSで使える配信ツール集",
    preview: "wordmark",
  },
  {
    name: "Flappy syumai",
    url: "https://flappy.syumai.app/",
    thumbnail: "/flappy-syumai.jpg",
    description: "土管のすき間を飛び抜けよう",
  },
  {
    name: "Flappy syumai 3D",
    url: "https://flappy3d.syumai.app/",
    thumbnail: "/flappy-syumai-3d.jpg",
    description: "雲の上を飛んでリングをくぐろう",
  },
];
