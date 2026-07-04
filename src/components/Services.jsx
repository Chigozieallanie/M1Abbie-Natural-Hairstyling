import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

// 1. Your Data (Fixed image paths for GitHub Pages + Vite)
const naturalHairStyling = [
  {
    title: 'Natural twists',
    image: `${import.meta.env.BASE_URL}images/natural-twists.png`,
    desc: 'A protective, cute, and comfy style that keeps your natural hair healthy and on point.',
    options: [
      { name: 'Natural twists', price: 'From UGX 30,000', duration: '180–435 minutes' },
    ],
  },
  {
    title: 'Cornrows',
    image: `${import.meta.env.BASE_URL}images/cornrows.png`,
    desc: 'Natural Hair braiding and flat-twist, no hair piece addition.',
    options: [
      { name: 'Cornrows', price: 'From UGX 25,000', duration: '3–4½ hours' },
    ],
  },
  {
    title: 'Braids',
    image: `${import.meta.env.BASE_URL}images/braids.png`,
    desc: 'Three strands hair braiding. Price includes a hair piece-basic.',
    options: [
      { name: 'Braids', price: 'From UGX 55,000', duration: '4–10 hours' },
    ],
  },
  {
    title: 'Natural styling',
    image: `${import.meta.env.BASE_URL}images/natural-styling.png`,
    desc: 'Bespoke natural styles.',
    options: [
      { name: 'Natural styling', price: 'From UGX 40,000', duration: '90–105 minutes' },
    ],
  },
  {
    title: 'Fluffy/ Loose Twists/Braids',
    image: `${import.meta.env.BASE_URL}images/fluffy.png`,
    desc: 'Soft, airy texture. Hair is twisted/braided in a relaxed, undone style. No add-ons, just your natural hair in a beautiful, free-flowing style.',
    options: [
      { name: 'Fluffy/ Loose Twists/Braids', price: 'UGX 45,000', duration: '6 hours' },
    ],
  },
];

const naturalHairCare = [
  {
    title: 'Washing',
    image: `${import.meta.env.BASE_URL}images/washing.png`,
    desc: 'Shampooing, conditioning and drying the hair.',
    options: [
      { name: 'Washing', price: 'From UGX 25,000', duration: '1–2½ hours' },
    ],
  },
  {
    title: 'Unplaiting',
    image: `${import.meta.env.BASE_URL}images/unplaiting.png`,
    desc: 'Gently taking down your braids, twists, or protective styles, done with care to protect your natural hair and avoid breakage.',
    options: [
      { name: 'Unplaiting', price: 'From UGX 15,000', duration: '75–315 minutes' },
    ],
  },
  {
    title: 'Natural hair care tutorial',
    image: `${import.meta.env.BASE_URL}images/natural-hair-care.png`,
    desc: 'DIY workshops to help you care for your own hair.',
    options: [
      { name: 'Natural hair care tutorial', price: 'UGX 45,000', duration: '' },
    ],
  },
  {
    title: 'Tsavorite Spritz Moisturizer Hair Spray',
    image: `${import.meta.env.BASE_URL}images/l1.png`,
    desc: 'Natural Effective Products For 4C Hair You Can’t Go Wrong With.',
    options: [
      { name: 'Tsavorite Spritz Moisturizer Hair Spray', price: 'From UGX 25,000', duration: '1–2½ hours' },
    ],
  },
  {
    title: 'Hair Product',
    image: `${import.meta.env.BASE_URL}images/kkkk.png`,
    desc: 'Shampooing & conditioning .',
    options: [
      { name: 'Hair Products', price: 'From UGX 25,000', duration: '1–2½ hours' },
    ],
  },
];

const bridalHairServices = [
  {
    title: 'Bridal Hair Package (Bride Only)',
    image: `${import.meta.env.BASE_URL}images/bridal-package.png`,
    desc: 'Consultation, optional trial session, and wedding day styling tailored to the bride’s preferences, with or without extensions.',
    options: [
      { name: 'Bridal Hair Package (Bride Only)', price: 'From UGX 500,000', duration: '2 hours' },
    ],
  },
  {
    title: 'Bridal Entourage Styling',
    image: `${import.meta.env.BASE_URL}images/bridal-entourage.png`,
    desc: 'Coordinated hairstyles for the bridal party, customized to complement the wedding theme. Group bookings may qualify for discounts.',
    options: [
      { name: 'Bridal Entourage Styling', price: 'From UGX 100,000', duration: '1 hour' },
    ],
  },
  {
    title: 'Wedding guest styles',
    image: `${import.meta.env.BASE_URL}images/wedding-guest.png`,
    desc: 'Elegant hairstyles for wedding attendees, suitable for various hair types and lengths. Pricing depends on the complexity of the chosen style.',
    options: [
      { name: 'Wedding guest styles', price: 'From UGX 45,000', duration: '105–120 minutes' },
    ],
  },
  {
    title: 'Bridal Hair Package (Bride Only)',
    image: `${import.meta.env.BASE_URL}images/hai3.png`,
    desc: 'Consultation, optional trial session, and wedding day styling tailored to the bride’s preferences, with or without extensions.',
    options: [
      { name: 'Bridal Hair Package (Bride Only)', price: 'From UGX 500,000', duration: '2 hours' },
    ],
  },
  {
    title: 'Bridal Hair Package (Bride Only)',
    image: `${import.meta.env.BASE_URL}images/hai2.png`,
    desc: 'Consultation, optional trial session, and wedding day styling tailored to the bride’s preferences, with or without extensions.',
    options: [
      { name: 'Bridal Hair Package (Bride Only)', price: 'From UGX 500,000', duration: '2 hours' },
    ],
  },
];
export default function Services() {
  const { addToCart } = useCart();

  return (
    <div className="services-page">
      <ServiceSection title="Natural Hair Styling" data={naturalHairStyling} addToCart={addToCart} />
      <ServiceSection title="Natural Hair Care" data={naturalHairCare} addToCart={addToCart} />
      <ServiceSection title="Bridal Hair Services" data={bridalHairServices} addToCart={addToCart} />
    </div>
  );
}