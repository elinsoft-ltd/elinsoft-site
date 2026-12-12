/**
 * Every real picture the site shows, imported once from src/assets (Astro optimises each one) and paired with its alt
 * text. The source path of each file in the ReadTheStupidText repo is listed in docs/plan/slices/02-real-content.md.
 */
import type { ImageMetadata } from 'astro';
import dinoIcon from '../assets/dino-icon.png';
import rtstIcon from '../assets/rtst-icon.png';
import coverXMarks from '../assets/cover-x-marks-the-treasure.jpg';
import coverSeagull from '../assets/cover-love-from-seagull-island.jpg';
import coverFreddy from '../assets/cover-freddy-and-the-slipper.jpg';
import coverBirthday from '../assets/cover-happy-birthday-seagull.jpg';
import phoneRecord from '../assets/dino-phone-record.jpg';
import phonePicture from '../assets/dino-phone-picture.jpg';
import ipadShelf from '../assets/dino-ipad-shelf.jpg';
import windowsReading from '../assets/dino-windows-reading.jpg';

export interface Art {
  src: ImageMetadata;
  alt: string;
}

export interface BookCover extends Art {
  title: string;
  tint: 'cream' | 'aqua' | 'lilac' | 'blush';
}

export const dinoIconArt: Art = {
  src: dinoIcon,
  alt: 'Dino, a smiling green dinosaur in round glasses and a striped nightcap, holding a purple book with a star, sitting on clouds in front of a full moon',
};

export const rtstIconArt: Art = {
  src: rtstIcon,
  alt: 'Read The Stupid Text app icon: white reading glasses on a blue background',
};

export const bookCovers: BookCover[] = [
  {
    title: 'X Marks the Treasure',
    src: coverXMarks,
    alt: 'Cover of X Marks the Treasure: Captain Kathryn holding a treasure map on her ship, with Pancake Polly, Izzy and Billy beside her and Seagull on her hat',
    tint: 'cream',
  },
  {
    title: 'Love from Seagull Island',
    src: coverSeagull,
    alt: 'Cover of Love from Seagull Island: Captain Kathryn and Pancake Polly on the deck of the pirate ship, with a family of three seagulls in front of them and the harbour behind',
    tint: 'aqua',
  },
  {
    title: 'Freddy and the Slipper',
    src: coverFreddy,
    alt: 'Cover of Freddy and the Slipper: a fox in a striped top in a moonlit garden, looking at a barbecue grill, with an old slipper on the grass',
    tint: 'lilac',
  },
  {
    title: 'Happy Birthday Seagull',
    src: coverBirthday,
    alt: 'Cover of Happy Birthday Seagull: Captain Kathryn with balloons and Seagull on her hat, Pancake Polly holding presents, and Izzy and Billy, at a party on the deck of the pirate ship decorated with bunting',
    tint: 'blush',
  },
];

export const deviceShots = {
  phoneRecord: {
    src: phoneRecord,
    alt: 'The Dino record-your-voice screen: tick who will record (Storyteller, Pip, Pop, Pim, Wolf) and a Start recording button',
  } satisfies Art,
  iphone: {
    src: phonePicture,
    alt: 'Dino on a phone: The Three Little Pigs, with a picture of three little pigs on a country path, the highlighted words and a play button',
  } satisfies Art,
  ipad: {
    src: ipadShelf,
    alt: 'Dino on a tablet: the Books shelf, a grid of picture-book covers, with a menu down the left side',
  } satisfies Art,
  windows: {
    src: windowsReading,
    alt: 'Dino on Windows: The Three Little Pigs, with its picture on the left, the words on the right with the first sentence highlighted, and a pause button',
  } satisfies Art,
};
