"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

const SafeImage = (props: ImageProps) => {
  const [hasError, setHasError] = useState(false);

  return (
    <Image
      {...props}
      onError={() => setHasError(true)}
      src={hasError ? "/assets/fallback.png" : props.src}
      alt={props.alt}
    />
  );
};

export default SafeImage;
