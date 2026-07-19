import { useState } from "react";
import { profile } from "../data/portfolio";

type ProfilePhotoProps = {
  className?: string;
  imageClassName?: string;
  size?: "md" | "lg" | "xl";
};

const sizeClasses = {
  md: "h-20 w-20 text-xl",
  lg: "h-28 w-28 text-4xl",
  xl: "h-40 w-40 text-5xl",
};

export default function ProfilePhoto({
  className = "",
  imageClassName = "",
  size = "lg",
}: ProfilePhotoProps) {
  const [hasError, setHasError] = useState(false);
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  const showPhoto = profile.photoUrl && !hasError;

  return (
    <div
      className={`relative overflow-hidden rounded-full border-4 border-white bg-white shadow-soft-lg ring-2 ring-accent/20 ${sizeClasses[size]} ${className}`}
    >
      {showPhoto ? (
        <img
          src={profile.photoUrl}
          alt={profile.name}
          className={`h-full w-full object-cover ${imageClassName}`}
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/20 to-accent-secondary/20 font-display font-bold text-accent">
          {initials}
        </div>
      )}
    </div>
  );
}
