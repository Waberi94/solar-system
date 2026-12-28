import { asset } from './asset.js'

export const videos = {
  sun: {
    title: 'Seven years of the Sun',
    length: 202,
    credit: 'NASA / Goddard Space Flight Center',
    page: 'https://images.nasa.gov/details/GSFC_20170211_SDO_m12500_Year7',
    id: 'GSFC_20170211_SDO_m12500_Year7',
  },
  mercury: {
    title: 'Mercury crosses the Sun',
    length: 85,
    credit: 'NASA / Goddard Space Flight Center',
    page: 'https://images.nasa.gov/details/GSFC_20160601_Mercury_m12268_Transit',
    id: 'GSFC_20160601_Mercury_m12268_Transit',
  },
  venus: {
    title: 'The electric wind of Venus',
    length: 160,
    credit: 'NASA / Goddard Space Flight Center',
    page: 'https://images.nasa.gov/details/GSFC_20160620_Venus_m12208_ElectricWind',
    id: 'GSFC_20160620_Venus_m12208_ElectricWind',
  },
  earth: {
    title: 'Earth views from the International Space Station',
    length: 201,
    credit: 'NASA / Johnson Space Center',
    page: 'https://images.nasa.gov/details/Earth%20Views%20from%20the%20International%20Space%20Station',
    id: 'Earth Views from the International Space Station',
  },
  mars: {
    title: 'MAVEN and the Martian atmosphere',
    length: 153,
    credit: 'NASA / Goddard Space Flight Center',
    page: 'https://images.nasa.gov/details/GSFC_20140625_MAVEN_m11581_Mars',
    id: 'GSFC_20140625_MAVEN_m11581_Mars',
  },
  jupiter: {
    title: 'Inside the Great Red Spot',
    length: 126,
    credit: 'NASA / Goddard Space Flight Center',
    page: 'https://images.nasa.gov/details/GSFC_20180313_Jupiter_m12878_GreatRedSpot',
    id: 'GSFC_20180313_Jupiter_m12878_GreatRedSpot',
  },
  saturn: {
    title: 'Cassini’s infrared Saturn',
    length: 393,
    credit: 'NASA / Goddard Space Flight Center',
    page: 'https://images.nasa.gov/details/GSFC_20170912_Cassini_m12709_CIRS_Short',
    id: 'GSFC_20170912_Cassini_m12709_CIRS_Short',
  },
  uranus: {
    title: 'Have we been to Uranus?',
    length: 109,
    credit: 'NASA / NASA 360',
    page: 'https://images.nasa.gov/details/Have%20We%20Been%20to%20Uranus',
    id: 'Have We Been to Uranus',
  },
  neptune: {
    title: 'Eye on Neptune',
    length: 195,
    credit: 'NASA / Science@NASA',
    page: 'https://images.nasa.gov/details/302_EyeOnNeptune',
    id: '302_EyeOnNeptune',
  },
  europa: {
    title: 'Europa Clipper mission overview',
    length: 266,
    credit: 'NASA / JPL-Caltech',
    page: 'https://images.nasa.gov/details/JPL-20240916-CLIPPRf-0001-Europa%20Clipper%20Mission%20Overview',
    id: 'JPL-20240916-CLIPPRf-0001-Europa Clipper Mission Overview',
  },
  titan: {
    title: 'A discovery on Titan',
    length: 97,
    credit: 'NASA / Goddard Space Flight Center',
    page: 'https://images.nasa.gov/details/GSFC_20170728_Titan_m12467_Discovery_4k',
    id: 'GSFC_20170728_Titan_m12467_Discovery_4k',
  },
  pluto: {
    title: 'Flying past Pluto',
    length: 23,
    credit: 'NASA / JHUAPL / SwRI',
    page: 'https://science.nasa.gov/photojournal/flying-past-pluto-animation/',
    src: 'https://assets.science.nasa.gov/content/dam/science/psd/photojournal/pia/pia19/pia19873/PIA19873_FLYTHROUGH_ANIMATION_V5.mp4',
  },
  io: {
    title: 'Infrared hot spots on Io',
    length: 20,
    credit: 'NASA / JPL-Caltech / SwRI / ASI / INAF',
    page: 'https://science.nasa.gov/photojournal/junos-jiram-captures-hots-spots-on-io/',
    src: 'https://assets.science.nasa.gov/content/dam/science/psd/photojournal/pia/pia26/pia26594/PIA26594.mp4',
  },
  triton: {
    title: 'A reconstructed flyby of Triton',
    length: 74,
    credit: 'NASA / JPL-Caltech / Lunar and Planetary Institute',
    page: 'https://science.nasa.gov/photojournal/triton-video/',
    src: 'https://assets.science.nasa.gov/content/dam/science/psd/photojournal/pia/pia18/pia18669/PIA18669-640.mp4',
  },
  enceladus: {
    title: 'Cassini’s last dedicated plume observation',
    length: 11,
    credit: 'NASA / JPL-Caltech / Space Science Institute',
    page: 'https://science.nasa.gov/resource/last-enceladus-plume-observation/',
    src: asset('video/enceladus.mp4'),
  },
  moon: {
    title: 'Artemis: returning to the Moon',
    length: 29,
    credit: 'Site owner. No NASA endorsement implied.',
    src: asset('video/artemis.mp4'),
  },
}
export function stream(v, quality = 'medium') {
  if (v.src) return v.src
  const key = encodeURIComponent(v.id)
  return 'https://images-assets.nasa.gov/video/' + key + '/' + key + '~' + quality + '.mp4'
}
