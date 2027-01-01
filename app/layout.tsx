import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/playfair-display/index.css";
import "./style.css";
const title =
  "Madina Akbari | Computer Science, AI Research & Software Development";
const description =
  "Explore Madina Akbari’s research in multilingual storytelling and computer vision, software projects and technical experience in Dhaka, Bangladesh.";
export const metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
