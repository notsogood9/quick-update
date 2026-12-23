/**
 * Typography Utility Classes
 * Font Stack: Open Sans (body), Montserrat (headings), Roboto (accents)
 * Professional business theme - clean, modern, readable
 */

export const typography = {
  // Heading styles with Montserrat font - professional and bold
  h1: "text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-tight tracking-tight",
  h2: "text-3xl sm:text-4xl lg:text-5xl font-heading font-bold leading-tight tracking-tight",
  h3: "text-2xl sm:text-3xl lg:text-4xl font-heading font-semibold leading-snug",
  h4: "text-xl sm:text-2xl font-heading font-semibold leading-snug",
  h5: "text-lg sm:text-xl font-heading font-medium leading-normal",
  h6: "text-base sm:text-lg font-heading font-medium leading-normal",
  
  // Body text styles with Open Sans font - clean and readable
  body: {
    large: "text-lg font-sans font-normal leading-relaxed",
    base: "text-base font-sans font-normal leading-relaxed",
    small: "text-sm font-sans font-normal leading-relaxed",
    xs: "text-xs font-sans font-normal leading-normal",
  },
  
  // Special text styles with Roboto accent font
  lead: "text-xl font-sans font-light leading-relaxed text-gray-600",
  subtitle: "text-lg font-sans font-medium leading-normal text-gray-700",
  caption: "text-sm font-accent font-normal leading-normal text-gray-500",
  
  // Code and technical text
  code: "font-mono text-sm bg-gray-100 px-2 py-1 rounded",
  codeBlock: "font-mono text-sm bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto",
  
  // Button and CTA text with Roboto accent font
  button: {
    large: "text-base font-accent font-semibold",
    base: "text-sm font-accent font-semibold",
    small: "text-xs font-accent font-semibold",
  },
  
  // Badge and label text with Roboto accent font
  badge: "text-xs font-accent font-medium uppercase tracking-wide",
  label: "text-sm font-accent font-medium",
};

/**
 * Usage example:
 * 
 * import { typography } from '@/utils/typography';
 * 
 * <h1 className={typography.h1}>Main Heading</h1>
 * <p className={typography.body.base}>Body text</p>
 * <span className={typography.badge}>Badge</span>
 */

export default typography;
