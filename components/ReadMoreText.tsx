import React, { useState } from "react";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";

interface ReadMoreTextProps {
  text: string;
  numberOfLines?: number;
  className?: string
}

export const ReadMoreText: React.FC<ReadMoreTextProps> = ({ 
  text,
  numberOfLines = 2,
  className=''
}) => {
  const [showFullText, setShowFullText] = useState(false);
  const toggleShow = () => setShowFullText(!showFullText);

  const shouldShowToggle = text.length > 100;

  return (
    <>
      <Text
        numberOfLines={showFullText ? undefined : numberOfLines}
        className={className}
      >
        {text}
      </Text>

      {shouldShowToggle && (
        <Pressable onPress={toggleShow}>
          <Text className="text-blue-600 font-semibold text-sm">
            {showFullText ? 'Read less' : 'Read more...'}
          </Text>
        </Pressable>
      )}
    </>
  );
}