'use client';

import { useState } from 'react';

interface Book {
  category: string;
  title: string;
  subtitle: string;
  description: string;
  status: string;
  publisher: string;
}

const BrandingBooksWebsite = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [subscribed, setSubscribed] = useState(false);

  const books: Book[] = [
    {
      category: 'Personal Branding',
      title: 'G.O.L.F',
      subtitle: 'God Over Life Forever',
      description:
        'A short, powerful book about faith, focus, discipline, purpose, and building your life one step at a time.',
      status: 'Available Now',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Personal Branding',
      title: 'The Person I Had to Become',
      subtitle: 'How to Rebrand Yourself After Tragedy',
      description:
        'A book for people rebuilding after pain, disappointment, loss, change, and life transitions.',
      status: 'Available Now',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Business Branding',
      title: 'Your Fantastic Brand',
      subtitle: 'A Business Branding Guide',
      description:
        'A practical guide for founders, creators, and small business owners who want a clearer brand and stronger message.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Personal Branding',
      title: 'Book Title 4',
      subtitle: 'Personal Branding Short Book',
      description:
        'Use this space for another personal branding book focused on identity, confidence, growth, or reinvention.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Business Branding',
      title: 'Book Title 5',
      subtitle: 'Business Branding Short Book',
      description:
        'Use this space for another business branding book focused on customers, message, trust, or sales clarity.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Personal Branding',
      title: 'Book Title 6',
      subtitle: 'Personal Branding Short Book',
      description:
        'Use this space for a book about rebuilding your reputation, finding your voice, and moving with purpose.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Business Branding',
      title: 'Book Title 7',
      subtitle: 'Business Branding Short Book',
      description:
        'Use this space for a book about building a brand that looks professional and communicates value clearly.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Personal Branding',
      title: 'Book Title 8',
      subtitle: 'Personal Branding Short Book',
      description:
        'Use this space for a book that helps readers understand who they are and what they want to become.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Business Branding',
      title: 'Book Title 9',
      subtitle: 'Business Branding Short Book',
      description:
        'Use this space for a book that teaches entrepreneurs how to position their product or service with confidence.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Personal Branding',
      title: 'Book Title 10',
      subtitle: 'Personal Branding Short Book',
      description:
        'Use this space for a book about courage, character, discipline, healing, and personal growth.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Business Branding',
      title: 'Book Title 11',
      subtitle: 'Business Branding Short Book',
      description:
        'Use this space for a book about building customer trust, brand consistency, and stronger marketing language.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Personal Branding',
      title: 'Book Title 12',
      subtitle: 'Personal Branding Short Book',
      description:
        'Use this space for a book about self awareness, resilience, forgiveness, and personal transformation.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Business Branding',
      title: 'Book Title 13',
      subtitle: 'Business Branding Short Book',
      description:
        'Use this space for a book about brand storytelling, customer pain points, and clear offers.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Personal Branding',
      title: 'Book Title 14',
      subtitle: 'Personal Branding Short Book',
      description:
        'Use this space for a book about becoming the person your next chapter requires you to be.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
    {
      category: 'Business Branding',
      title: 'Book Title 15',
      subtitle: 'Business Branding Short Book',
      description:
        'Use this space for a book about turning ideas, experience, and expertise into a trusted business brand.',
      status: 'Coming Soon',
      publisher: 'Fairway Green Publishing',
    },
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      console.log('Newsletter signup:', formData);
      setSubscribed(true);
      setTimeout(() => {
        setFormData({ name: '', email: '' });
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <main className="min-h-screen bg-white text-stone-950">
      {/* Header */}
      <header className="border-b border-stone-200 bg-white sticky top-0 z-50 shadow-sm">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-10">
          <div>
            <p className="text-lg font-black tracking-tight">MinNefer Mjayi Mernahkem</p>
            <p className="text-sm text-stone-600">Published by Fairway Green Publishing</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-bold">
            <a
              href="#books"
              className="rounded-full border border-stone-300 px-4 py-2 hover:border-emerald-500 hover:text-emerald-700"
            >
              Books
            </a>
            <a
              href="#about"
              className="rounded-full border border-stone-300 px-4 py-2 hover:border-emerald-500 hover:text-emerald-700"
            >
              About
            </a>
            <a
              href="#contact"
              className="rounded-full bg-stone-950 px-4 py-2 text-white hover:bg-emerald-700"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white via-emerald-50 to-amber-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-emerald-700">
              Fairway Green Publishing Presents
            </p>
            <h1 className="text-5xl font-black leading-tight tracking-tight text-stone-950 md:text-7xl">
              Books that help people rebrand their life, voice, and business.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700">
              Welcome to the official home for short, practical, meaningful books on personal branding, business branding, purpose, recovery, and reinvention.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#books"
                className="rounded-2xl bg-emerald-600 px-6 py-4 font-black text-white shadow-lg hover:bg-emerald-700"
              >
                Explore the Books
              </a>
              <a
                href="#newsletter"
                className="rounded-2xl border border-stone-300 bg-white px-6 py-4 font-black text-stone-950 shadow-sm hover:border-emerald-600 hover:text-emerald-700"
              >
                Get Book Updates
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-xl">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-72 w-full items-center justify-center overflow-hidden rounded-[1.5rem] border border-dashed border-stone-300 bg-stone-100">
                <div className="px-6 text-center">
                  <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-500">
                    Author Photo
                  </p>
                  <p className="mt-3 text-lg font-bold text-stone-700">
                    Add your professional photo here
                  </p>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    Replace this placeholder with your image file when the website is hosted.
                  </p>
                </div>
              </div>
              <p className="mt-6 text-sm font-black uppercase tracking-[0.25em] text-emerald-700">
                Author
              </p>
              <h2 className="mt-2 text-3xl font-black text-stone-950">
                MinNefer Mjayi Mernahkem
              </h2>
              <p className="mt-3 leading-7 text-stone-700">
                Author of personal branding and business branding books that help people rebuild, grow, and communicate their value with confidence.
              </p>
              <p className="mt-4 rounded-full bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-800">
                Published by Fairway Green Publishing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="flex min-h-[420px] items-center justify-center rounded-[2rem] border border-dashed border-stone-300 bg-stone-100 p-8 text-center shadow-sm">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-500">
                About the Author Photo
              </p>
              <p className="mt-3 text-xl font-black text-stone-800">
                Place your second author image here
              </p>
              <p className="mt-2 leading-7 text-stone-600">
                This can be the same photo from the hero section or a different photo that feels warm and professional.
              </p>
            </div>
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">
              About the Author
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">
              MinNefer Mjayi Mernahkem
            </h2>
            <div className="mt-5 space-y-5 text-lg leading-8 text-stone-700">
              <p>
                MinNefer Mjayi Mernahkem writes books on personal branding and business branding designed to help people grow, rebuild, and communicate their purpose and value with clarity.
              </p>
              <p>
                His work speaks to people who are building, rebuilding, recovering, launching, and becoming clearer about who they are and what they offer the world.
              </p>
              <p className="font-bold text-stone-950">
                Published by Fairway Green Publishing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-black text-emerald-700">Personal</p>
            <p className="mt-3 leading-7 text-stone-700">
              Books for identity, confidence, healing, courage, purpose, and reinvention.
            </p>
          </div>
          <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-black text-emerald-700">Business</p>
            <p className="mt-3 leading-7 text-stone-700">
              Books for messaging, trust, positioning, customer clarity, and brand value.
            </p>
          </div>
          <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-black text-emerald-700">Short Reads</p>
            <p className="mt-3 leading-7 text-stone-700">
              Practical books designed for busy readers who want wisdom they can apply.
            </p>
          </div>
        </div>
      </section>

      {/* Books Section */}
      <section id="books" className="bg-stone-50 px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">
                Fairway Green Publishing Book Library
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
                A bigger shelf for your growing catalog.
              </h2>
              <p className="mt-5 text-lg leading-8 text-stone-700">
                This section is built for 15 books now, and it can easily expand as your catalog grows.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white px-5 py-4 shadow-sm">
              <p className="text-sm font-bold text-stone-600">Current capacity</p>
              <p className="text-3xl font-black text-stone-950">15 Books</p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {books.map((book, index) => (
              <article
                key={book.title}
                className="flex min-h-[455px] flex-col justify-between rounded-[2rem] border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-black uppercase tracking-wide text-emerald-700">
                      {book.category}
                    </span>
                    <span className={`rounded-full px-3 py-2 text-xs font-black uppercase ${
                      book.status === 'Available Now'
                        ? 'bg-green-50 text-green-800'
                        : 'bg-amber-50 text-amber-800'
                    }`}>
                      {book.status}
                    </span>
                  </div>

                  <div className="flex h-56 items-center justify-center rounded-[1.5rem] border border-stone-200 bg-gradient-to-br from-stone-100 via-white to-emerald-50 p-5 text-center">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.2em] text-stone-500">
                        Book {index + 1}
                      </p>
                      <h3 className="mt-4 text-2xl font-black leading-tight text-stone-950">
                        {book.title}
                      </h3>
                      <p className="mt-2 text-sm font-bold text-emerald-700">
                        {book.subtitle}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-5 text-2xl font-black leading-tight">
                    {book.title}
                  </h3>
                  <p className="mt-1 font-bold text-emerald-700">{book.subtitle}</p>
                  <p className="mt-2 text-sm font-semibold text-stone-600">
                    Published by {book.publisher}
                  </p>
                  <p className="mt-4 leading-7 text-stone-700">{book.description}</p>
                </div>
                <a
                  href="#newsletter"
                  className="mt-6 rounded-2xl bg-stone-950 px-5 py-3 text-center font-black text-white hover:bg-emerald-700"
                >
                  Learn More
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Branding Types Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">
              Personal Branding
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight">
              Rebuild the person. Then rebuild the message.
            </h2>
            <p className="mt-5 leading-8 text-stone-700">
              These books help readers look at identity, purpose, pain, courage, reputation, growth, and the person they are becoming.
            </p>
          </div>
          <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-amber-700">
              Business Branding
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight">
              Make the value clear before you ask people to buy.
            </h2>
            <p className="mt-5 leading-8 text-stone-700">
              These books help entrepreneurs sharpen their message, understand their customer, build trust, and communicate with more confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="newsletter" className="border-y border-stone-200 bg-gradient-to-r from-emerald-50 to-amber-50 px-6 py-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">
              Stay Connected
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Get new book releases, short lessons, and branding tools.
            </h2>
            <p className="mt-5 text-lg leading-8 text-stone-700">
              Join our reader list to stay updated on new releases, exclusive content, and special offers.
            </p>
          </div>
          <form
            onSubmit={handleNewsletterSubmit}
            className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm"
          >
            <label className="block text-sm font-black uppercase tracking-wider text-stone-700">
              Name
            </label>
            <input
              type="text"
              className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-4 py-4 text-stone-950 outline-none focus:border-emerald-600"
              placeholder="Your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <label className="mt-5 block text-sm font-black uppercase tracking-wider text-stone-700">
              Email
            </label>
            <input
              type="email"
              className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-4 py-4 text-stone-950 outline-none focus:border-emerald-600"
              placeholder="Your email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <button
              type="submit"
              className="mt-6 w-full rounded-2xl bg-emerald-600 px-6 py-4 font-black text-white hover:bg-emerald-700 disabled:opacity-50"
              disabled={subscribed}
            >
              {subscribed ? '✓ Successfully subscribed!' : 'Join the Reader List'}
            </button>
          </form>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="rounded-[2rem] border border-stone-200 bg-stone-950 p-8 text-white shadow-xl md:p-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-300">
                Speaking, Bulk Orders, and Partnerships
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">
                Bring these books to your team, school, organization, or event.
              </h2>
            </div>
            <div className="text-lg leading-8 text-stone-300">
              <p>
                Use this section for speaking requests, workshops, business branding sessions, personal branding talks, book clubs, group orders, and media inquiries.
              </p>
              <a
                href="mailto:mjmm45@gmail.com"
                className="mt-6 inline-block rounded-2xl bg-white px-6 py-4 font-black text-stone-950 hover:bg-emerald-200"
              >
                Contact the Author
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 px-6 py-10 text-center text-sm text-stone-600 lg:px-10">
        <p>Copyright © 2026 MinNefer Mjayi Mernahkem. All rights reserved.</p>
        <p className="mt-2 font-bold">Published by Fairway Green Publishing</p>
      </footer>
    </main>
  );
};

export default BrandingBooksWebsite;
