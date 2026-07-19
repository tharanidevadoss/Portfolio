import type { ReactNode } from "react";
import { profile } from "../data/portfolio";

type ResumeLinkProps = {
  className?: string;
  children: ReactNode;
};

export default function ResumeLink({ className = "", children }: ResumeLinkProps) {
  return (
    <a
      href={profile.resumeUrl}
      download={profile.resumeFileName}
      className={className}
    >
      {children}
    </a>
  );
}
