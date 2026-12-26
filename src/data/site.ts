interface Site {
  name: string;
  statement: string;
  openTo: string;
  location: string;
  email: string;
  linkedin: string;
  /** Path in public/, e.g. '/krunal-dave-cv.pdf'. CV links appear once this is set. */
  cv?: string;
}

export const site: Site = {
  name: 'Krunal Dave',
  statement:
    'I lead product and delivery in places where a release has to clear compliance before it ships.',
  openTo: 'Technical Program and Delivery Manager roles',
  location: 'Ahmedabad, India. Remote since 2013.',
  email: 'krunal.dave88@gmail.com',
  linkedin: 'linkedin.com/in/krunaldave88',
};
