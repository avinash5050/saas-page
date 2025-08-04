'use client';

import { useState } from 'react';
import Image from 'next/image';
const testimonials = [
  {
    name: 'Sophie Lee',
    title: 'Founder, BrightApps',
    quote:
      "This SaaS platform transformed our operations. Easy to use, reliable, and the support team is incredible.",
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'John Carter',
    title: 'CTO, Growthly',
    quote:
      "We scaled faster thanks to their intuitive dashboard and blazing-fast performance. Highly recommend!",
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
  {
    name: 'Priya Nair',
    title: 'Marketing Lead, ScaleUp',
    quote:
      "The perfect blend of simplicity and power. I onboarded my team in a day and we’ve loved it since.",
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
];

export function Testimonial() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % testimonials.length);
  const prev = () => setIndex((index - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-20 bg-white px-4 md:px-16">
      <h2 className="text-4xl font-bold text-center mb-12">What Our Users Say</h2>
      <div className="max-w-2xl mx-auto text-center relative bg-gray-50 p-10 rounded-2xl shadow-lg">
       <Image
  src={testimonials[index].image}
  alt={testimonials[index].name}
  width={80}
  height={80}
  className="rounded-full mx-auto mb-4"
/>
        <p className="text-lg text-gray-700 italic">{testimonials[index].quote}</p>
        <h4 className="mt-6 font-semibold text-gray-900">{testimonials[index].name}</h4>
        <p className="text-sm text-gray-500">{testimonials[index].title}</p>

        <div className="mt-6 flex justify-center gap-6">
          <button
            onClick={prev}
            className="text-blue-600 hover:text-blue-800 text-2xl font-bold"
            aria-label="Previous testimonial"
          >
            ‹
          </button>
          <button
            onClick={next}
            className="text-blue-600 hover:text-blue-800 text-2xl font-bold"
            aria-label="Next testimonial"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
