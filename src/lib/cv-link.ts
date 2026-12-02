
export const CV_HREF: string = "/Mr-Damilare-Cv.pdf";

export type CvLinkProps = {
  href?: string;
  target?: string;
  rel?: string;
  "aria-disabled"?: boolean;
  onClick?: (e: { preventDefault: () => void }) => void;
};


export function getCvLinkProps(href: string = CV_HREF): CvLinkProps {
  const isLive = href !== "#" && href !== "";

  if (!isLive) {
    return { "aria-disabled": true, onClick: (e) => e.preventDefault() };
  }

  return { href, target: "_blank", rel: "noopener noreferrer" };
}
