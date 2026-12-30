"use client";

import { AnimatedText } from "./AnimatedText";
import { ProfilePicture } from "./ProfilePicture";

interface AnimatedProfilePictureProps {
  delay?: number;
}

export function AnimatedProfilePicture({
  delay = 0,
}: AnimatedProfilePictureProps) {
  return (
    <AnimatedText as="div" delay={delay} duration={0.4}>
      <ProfilePicture />
    </AnimatedText>
  );
}
