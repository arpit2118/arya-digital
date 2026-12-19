/**
 * Placeholder photography from Unsplash, used until real project and team
 * photos are available. Swap any `id` (or the whole `src`) for your own.
 */
export interface Photo {
  src: string
  alt: string
  caption?: string
}

const unsplash = (id: string, alt: string, caption?: string): Photo => ({
  src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=75`,
  alt,
  caption,
})

export const pagePhotos = {
  home: [
    unsplash('1522071820081-009f0129c71c', 'A team collaborating around laptops', 'Collaborative planning'),
    unsplash('1460925895917-afdab827c52f', 'Laptop showing website analytics', 'Performance insights'),
    unsplash('1498050108023-c5249f4df085', 'Code editor open on a laptop', 'Clean development'),
    unsplash('1441986300917-64674bd600d8', 'A modern local retail store', 'Local businesses'),
  ],
  about: [
    unsplash('1551434678-e076c223a692', 'Team working together in a bright office', 'How we work'),
    unsplash('1556761175-5973dc0f32e7', 'Business meeting around a table', 'Listening first'),
    unsplash('1504384308090-c894fdcc538d', 'Modern coworking space', 'Our studio'),
    unsplash('1531403009284-440f080d1e12', 'Team brainstorming with sticky notes', 'Ideas to execution'),
  ],
  services: [
    unsplash('1517694712202-14dd9538aa97', 'Developer writing code on a laptop', 'Website development'),
    unsplash('1553877522-43269d4ea984', 'Strategy session with notes and laptop', 'Local SEO strategy'),
    unsplash('1486312338219-ce68d2c6f44d', 'Hands typing on a laptop keyboard', 'Ongoing maintenance'),
    unsplash('1542744173-8e7e53415bb0', 'Presenting results to a client', 'Business profile growth'),
  ],
  work: [
    unsplash('1517248135467-4c7edcad34c4', 'Interior of a modern restaurant', 'Restaurants'),
    unsplash('1534438327276-14e5300c3a48', 'Gym with training equipment', 'Gyms & fitness'),
    unsplash('1560066984-138dadb4c035', 'Stylish hair salon interior', 'Salons'),
    unsplash('1560518883-ce09059eeffa', 'Real estate agent handing over keys', 'Real estate'),
  ],
  project: [
    unsplash('1519389950473-47ba0277781c', 'Team reviewing designs on laptops', 'Design review'),
    unsplash('1432888498266-38ffec3eaf0a', 'Tidy workspace with laptop and notebook', 'Planning the layout'),
    unsplash('1581291518857-4e27b48ff24e', 'Designer sketching interface wireframes', 'Wireframes'),
    unsplash('1519494026892-80bbd2d6fd0d', 'Bright, modern clinic interior', 'Real-world context'),
  ],
  contact: [
    unsplash('1423666639041-f56000c27a9a', 'Desk with laptop, phone and notebook', 'Get in touch'),
    unsplash('1516321318423-f06f85e504b3', 'Video call on a laptop', 'Remote consultations'),
    unsplash('1557804506-669a67965ba0', 'Bright modern office space', 'Friendly conversations'),
    unsplash('1600880292203-757bb62b4baf', 'Two people shaking hands in a meeting', 'Long-term partnership'),
  ],
  notFound: [unsplash('1556155092-490a1ba16284', 'Empty workspace with a laptop', 'Nothing here yet')],
} satisfies Record<string, Photo[]>
