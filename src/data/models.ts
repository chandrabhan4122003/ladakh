export type Model = {
  slug: string;
  name: string;
  image: string; // path or URL
  description: string;
  gallery?: string[];
};

export const models: Model[] = [
  {
    slug: 'shanti-stupa',
    name: 'Shanti Stupa',
    image: '/shantistupa1.jpg',
    gallery: ['/shantistupa1.jpg', '/shantistupa2.jpg', '/shantistupa3.jpg'],
    description:
      'Shanti Stupa, built in 1991 by Japanese monk Gyomyo Nakamura and Ladakhi Buddhists, stands as a symbol of peace and harmony. Though modern, it connects deeply with Ladakh’s ancient Buddhist heritage. The stupa reflects the region’s timeless message of compassion and unity, continuing the spiritual legacy that has shaped Ladakh’s history for centuries.',
  },
  {
    slug: 'gautam-buddha',
    name: 'Gautam Buddha',
    image: '/gautambuddha1.jpg',
    gallery: ['/gautambuddha1.jpg', '/gautambuddha2.jpg', '/gautambuddha3.jpg'],
    description:
      'Gautam Buddha, born in Lumbini around 563 BCE, attained enlightenment and shared his message of peace, compassion, and truth. His teachings later spread to Ladakh, where Buddhism became a way of life. The monasteries and stupas of Ladakh, like Hemis and Shanti Stupa, preserve Buddha’s timeless message. Even today, Ladakh stands as a land where the spirit of Buddha lives on in harmony and faith.',
  },
  {
    slug: 'siachen-glacier',
    name: 'Siachen Glacier',
    image: '/siachenglacier1.jpg',
    gallery: ['/siachenglacier1.jpg', '/siachenglacier2.jpg', '/siachenglacier3.jpg'],
    description:
      'The Siachen Glacier, located in northern Ladakh, is the world’s highest battlefield. In 1984, during Operation Meghdoot, India took control of this region to protect its borders. Since then, brave Indian soldiers have guarded the glacier in extreme conditions. Siachen stands as a symbol of courage, sacrifice, and national pride — showing Ladakh’s vital role in India’s history and defense.',
  },
  {
    slug: 'bofors-gun',
    name: 'Bofors Gun',
    image: '/boforsgun1.jpg',
    gallery: ['/boforsgun1.jpg'],
    description:
      'The Bofors FH-77B 155mm howitzer, made in Sweden and inducted into the Indian Army in 1986, became a hero of the 1999 Kargil War. Its long-range and accuracy proved vital in Ladakh’s mountains, helping India reclaim peaks like Tiger Hill. Even today, Bofors guns guard the high borders of Ladakh, symbolizing the strength, bravery, and resilience of our soldiers.',
  },
  {
    slug: 'leh-palace',
    name: 'Leh Palace',
    image: '/lehpalace1.jpg',
    gallery: ['/lehpalace1.jpg'],
    description:
      'Leh Palace, built in the 17th century by King Sengge Namgyal, overlooks Leh town and the Indus valley. Inspired by Tibet’s Potala Palace, it was the royal residence of Ladakh’s Namgyal dynasty. The palace showcases Tibetan architecture, murals, and Buddhist relics, reflecting Ladakh’s rich culture and history. Today, it stands as a symbol of Ladakh’s royal heritage and artistic glory.',
  },
];

