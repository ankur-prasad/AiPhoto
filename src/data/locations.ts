import { Location } from './types';

// Placeholder data for locations and photos
export const locations: Location[] = [
  {
    id: 'tokyo',
    name: 'Tokyo, Japan',
    country: 'Japan',
    coordinates: [35.6762, 139.6503],
    image: '/images/placeholders/tokyo-1.jpg',
    description: 'Vibrant cityscape and traditional culture blend in Japan\'s capital.',
    photos: [
      {
        id: 'tokyo-1',
        url: '/images/placeholders/tokyo-1.jpg',
        title: 'Tokyo Skyline',
        description: 'View of Tokyo skyline with Mount Fuji in the background.',
        captureDate: '2023-04-15',
        camera: 'Sony A7IV',
        settings: 'f/8, 1/250s, ISO 100'
      },
      {
        id: 'tokyo-2',
        url: '/images/placeholders/tokyo-2.jpg',
        title: 'Shibuya Crossing',
        description: 'The famous Shibuya pedestrian crossing at dusk.',
        captureDate: '2023-04-16',
        camera: 'Sony A7IV',
        settings: 'f/4, 1/60s, ISO 400'
      }
    ]
  },
  {
    id: 'santorini',
    name: 'Santorini, Greece',
    country: 'Greece',
    coordinates: [36.3932, 25.4615],
    image: '/images/placeholders/santorini-1.jpg',
    description: 'Stunning island with iconic blue domes and breathtaking sunsets.',
    photos: [
      {
        id: 'santorini-1',
        url: '/images/placeholders/santorini-1.jpg',
        title: 'Blue Domes of Oia',
        description: 'Classic view of the blue-domed churches in Oia.',
        captureDate: '2022-06-23',
        camera: 'Canon EOS R5',
        settings: 'f/11, 1/200s, ISO 100'
      },
      {
        id: 'santorini-2',
        url: '/images/placeholders/santorini-2.jpg',
        title: 'Santorini Sunset',
        description: 'Sunset view over the caldera from Imerovigli.',
        captureDate: '2022-06-24',
        camera: 'Canon EOS R5',
        settings: 'f/8, 1/125s, ISO 200'
      }
    ]
  },
  {
    id: 'iceland',
    name: 'Iceland Highlands',
    country: 'Iceland',
    coordinates: [64.9631, -19.0208],
    image: '/images/placeholders/iceland-1.jpg',
    description: 'Dramatic landscapes with volcanic mountains and glacial features.',
    photos: [
      {
        id: 'iceland-1',
        url: '/images/placeholders/iceland-1.jpg',
        title: 'Vestrahorn Mountain',
        description: 'Black sand beach with the dramatic Vestrahorn mountain.',
        captureDate: '2021-08-10',
        camera: 'Nikon Z7',
        settings: 'f/11, 1/60s, ISO 64'
      },
      {
        id: 'iceland-2',
        url: '/images/placeholders/iceland-2.jpg',
        title: 'Landmannalaugar',
        description: 'Colorful rhyolite mountains in the highlands of Iceland.',
        captureDate: '2021-08-12',
        camera: 'Nikon Z7',
        settings: 'f/16, 1/30s, ISO 64'
      }
    ]
  },
  {
    id: 'swiss-alps',
    name: 'Swiss Alps',
    country: 'Switzerland',
    coordinates: [46.8182, 8.2275],
    image: '/images/placeholders/swiss-1.jpg',
    description: 'Majestic alpine peaks and pristine mountain lakes.',
    photos: [
      {
        id: 'swiss-1',
        url: '/images/placeholders/swiss-1.jpg',
        title: 'Matterhorn Reflection',
        description: 'Reflection of the Matterhorn in Riffelsee lake at dawn.',
        captureDate: '2022-09-18',
        camera: 'Canon EOS R5',
        settings: 'f/11, 1/30s, ISO 100'
      }
    ]
  },
  {
    id: 'patagonia',
    name: 'Patagonia, Chile',
    country: 'Chile',
    coordinates: [-51.2657, -72.3491],
    image: '/images/placeholders/patagonia-1.jpg',
    description: 'Wild and rugged landscapes at the end of the world.',
    photos: [
      {
        id: 'patagonia-1',
        url: '/images/placeholders/patagonia-1.jpg',
        title: 'Torres del Paine',
        description: 'The iconic peaks of Torres del Paine National Park at sunrise.',
        captureDate: '2023-01-05',
        camera: 'Sony A7IV',
        settings: 'f/11, 1/125s, ISO 100'
      }
    ]
  },
  {
    id: 'morocco',
    name: 'Morocco Desert',
    country: 'Morocco',
    coordinates: [31.7917, -7.0926],
    image: '/images/placeholders/morocco-1.jpg',
    description: 'Endless sand dunes and ancient desert landscapes.',
    photos: [
      {
        id: 'morocco-1',
        url: '/images/placeholders/morocco-1.jpg',
        title: 'Sahara Sand Dunes',
        description: 'Endless sand dunes of the Sahara Desert at sunset.',
        captureDate: '2022-03-12',
        camera: 'Fujifilm GFX 100S',
        settings: 'f/8, 1/250s, ISO 100'
      }
    ]
  },
  {
    id: 'norway',
    name: 'Norwegian Fjords',
    country: 'Norway',
    coordinates: [60.4720, 5.4829],
    image: '/images/placeholders/norway-1.jpg',
    description: 'Deep fjords carved by glaciers surrounded by towering cliffs.',
    photos: [
      {
        id: 'norway-1',
        url: '/images/placeholders/norway-1.jpg',
        title: 'Geirangerfjord',
        description: 'View of the majestic Geirangerfjord from Flydalsjuvet viewpoint.',
        captureDate: '2022-07-20',
        camera: 'Sony A7IV',
        settings: 'f/11, 1/60s, ISO 100'
      }
    ]
  },
  {
    id: 'bali',
    name: 'Bali, Indonesia',
    country: 'Indonesia',
    coordinates: [-8.4095, 115.1889],
    image: '/images/placeholders/bali-1.jpg',
    description: 'Tropical paradise with lush rice terraces and volcanic landscapes.',
    photos: [
      {
        id: 'bali-1',
        url: '/images/placeholders/bali-1.jpg',
        title: 'Tegalalang Rice Terraces',
        description: 'Sunrise over the lush Tegalalang rice terraces.',
        captureDate: '2023-02-15',
        camera: 'Fujifilm X-T4',
        settings: 'f/8, 1/125s, ISO 160'
      }
    ]
  },
  {
    id: 'scotland',
    name: 'Scottish Highlands',
    country: 'Scotland',
    coordinates: [56.8198, -5.1052],
    image: '/images/placeholders/scotland-1.jpg',
    description: 'Misty highlands with ancient castles and dramatic landscapes.',
    photos: [
      {
        id: 'scotland-1',
        url: '/images/placeholders/scotland-1.jpg',
        title: 'Glencoe Valley',
        description: 'Dramatic landscape of Glencoe Valley on a misty morning.',
        captureDate: '2021-10-05',
        camera: 'Nikon Z7',
        settings: 'f/11, 1/30s, ISO 64'
      }
    ]
  },
  {
    id: 'new-zealand',
    name: 'New Zealand',
    country: 'New Zealand',
    coordinates: [-44.0023, 170.4548],
    image: '/images/placeholders/nz-1.jpg',
    description: 'Diverse landscapes from fjords to mountains to lakes.',
    photos: [
      {
        id: 'nz-1',
        url: '/images/placeholders/nz-1.jpg',
        title: 'Mount Cook',
        description: 'Aoraki/Mount Cook reflected in Lake Pukaki.',
        captureDate: '2022-11-28',
        camera: 'Canon EOS R5',
        settings: 'f/11, 1/60s, ISO 100'
      }
    ]
  },
  {
    id: 'himalayas',
    name: 'Himalayan Peaks',
    country: 'Nepal',
    coordinates: [27.9881, 86.9250],
    image: '/images/placeholders/himalayas-1.jpg',
    description: 'The world\'s highest peaks and spiritual mountain landscapes.',
    photos: [
      {
        id: 'himalayas-1',
        url: '/images/placeholders/himalayas-1.jpg',
        title: 'Everest Base Camp',
        description: 'View of Mount Everest from Kala Patthar at sunrise.',
        captureDate: '2021-05-18',
        camera: 'Sony A7R IV',
        settings: 'f/11, 1/125s, ISO 100'
      }
    ]
  },
  {
    id: 'croatia',
    name: 'Croatian Coast',
    country: 'Croatia',
    coordinates: [42.6507, 18.0944],
    image: '/images/placeholders/croatia-1.jpg',
    description: 'Historic coastal cities with crystal clear Adriatic waters.',
    photos: [
      {
        id: 'croatia-1',
        url: '/images/placeholders/croatia-1.jpg',
        title: 'Dubrovnik Old Town',
        description: 'Aerial view of the walled city of Dubrovnik at sunset.',
        captureDate: '2022-08-10',
        camera: 'DJI Mavic 3',
        settings: 'f/2.8, 1/400s, ISO 100'
      }
    ]
  }
];