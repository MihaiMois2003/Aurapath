import { View } from 'react-native';
import { Spacing } from '@/constants';

interface SpacerProps {
  size?: keyof typeof Spacing;
  horizontal?: boolean;
  flex?: number;
}

export function Spacer({ size = 'md', horizontal = false, flex }: SpacerProps) {
  if (flex !== undefined) {
    return <View style={{ flex }} />;
  }
  const dimension = Spacing[size];
  return (
    <View
      style={
        horizontal ? { width: dimension } : { height: dimension }
      }
    />
  );
}
