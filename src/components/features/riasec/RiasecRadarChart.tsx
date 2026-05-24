import { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  G,
  Line,
  Polygon,
  Text as SvgText,
} from 'react-native-svg';
import { RIASEC_COLORS, RIASEC_DIMENSIONS, Springs } from '@/constants';
import type { RiasecScore } from '@/types';

const AnimatedPolygon = Animated.createAnimatedComponent(Polygon);

const DIMS = ['R', 'I', 'A', 'S', 'E', 'C'] as const;
const GRID_LEVELS = [0.2, 0.4, 0.6, 0.8, 1.0];

interface RiasecRadarChartProps {
  scores: RiasecScore;
  size?: number;
  delay?: number;
  showLabels?: boolean;
  dominantDimensions?: (typeof DIMS[number])[];
  overlayScores?: RiasecScore;
  overlayColor?: string;
}

function angleForIndex(i: number): number {
  'worklet';
  return -Math.PI / 2 + i * (Math.PI / 3);
}

function pointAt(cx: number, cy: number, r: number, i: number): { x: number; y: number } {
  const a = -Math.PI / 2 + i * (Math.PI / 3);
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

function hexagonPoints(cx: number, cy: number, r: number): string {
  return DIMS.map((_, i) => {
    const p = pointAt(cx, cy, r, i);
    return `${p.x.toFixed(2)},${p.y.toFixed(2)}`;
  }).join(' ');
}

export function RiasecRadarChart({
  scores,
  size = 260,
  delay = 0,
  showLabels = true,
  dominantDimensions,
  overlayScores,
  overlayColor = '#6C63FF',
}: RiasecRadarChartProps) {
  const LABEL_PAD = showLabels ? 28 : 8;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = cx - LABEL_PAD;

  const scoreArr = useSharedValue<number[]>(
    DIMS.map((d) => (scores[d] ?? 0) / 100),
  );
  const overlayArr = useSharedValue<number[]>(
    DIMS.map((d) => (overlayScores ? (overlayScores[d] ?? 0) / 100 : 0)),
  );

  const progress = useSharedValue(0);

  useEffect(() => {
    scoreArr.value = DIMS.map((d) => (scores[d] ?? 0) / 100);
    overlayArr.value = DIMS.map((d) =>
      overlayScores ? (overlayScores[d] ?? 0) / 100 : 0,
    );
    progress.value = withDelay(delay, withSpring(1, Springs.smooth));
  }, [delay, overlayArr, overlayScores, progress, scoreArr, scores]);

  const mainPolygonProps = useAnimatedProps(() => {
    'worklet';
    const p = progress.value;
    const pts = scoreArr.value.map((s, i) => {
      const angle = angleForIndex(i);
      const r = s * maxR * p;
      return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
    });
    return { points: pts.join(' ') };
  });

  const overlayPolygonProps = useAnimatedProps(() => {
    'worklet';
    const p = progress.value;
    const pts = overlayArr.value.map((s, i) => {
      const angle = angleForIndex(i);
      const r = s * maxR * p;
      return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
    });
    return { points: pts.join(' ') };
  });

  const gridHexagons = useMemo(
    () =>
      GRID_LEVELS.map((level) => ({
        level,
        pts: hexagonPoints(cx, cy, maxR * level),
      })),
    [cx, cy, maxR],
  );

  const axisLines = useMemo(
    () =>
      DIMS.map((_, i) => {
        const end = pointAt(cx, cy, maxR, i);
        return { x1: cx, y1: cy, x2: end.x, y2: end.y };
      }),
    [cx, cy, maxR],
  );

  const labelPositions = useMemo(
    () =>
      DIMS.map((dim, i) => {
        const pos = pointAt(cx, cy, maxR + LABEL_PAD - 6, i);
        const isDominant = dominantDimensions?.includes(dim) ?? false;
        return { dim, x: pos.x, y: pos.y, isDominant };
      }),
    [cx, cy, maxR, LABEL_PAD, dominantDimensions],
  );

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        {gridHexagons.map(({ level, pts }) => (
          <Polygon
            key={level}
            points={pts}
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth={1}
          />
        ))}

        {axisLines.map((line, i) => (
          <Line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={1}
          />
        ))}

        <AnimatedPolygon
          animatedProps={mainPolygonProps}
          fill="rgba(108, 99, 255, 0.18)"
          stroke={overlayColor}
          strokeWidth={2}
          strokeLinejoin="round"
        />

        {overlayScores ? (
          <AnimatedPolygon
            animatedProps={overlayPolygonProps}
            fill="rgba(255, 101, 132, 0.15)"
            stroke="#FF6584"
            strokeWidth={2}
            strokeLinejoin="round"
            strokeDasharray="4 3"
          />
        ) : null}

        {DIMS.map((dim, i) => {
          const pos = pointAt(cx, cy, (scores[dim] / 100) * maxR, i);
          const color = RIASEC_COLORS[dim];
          return (
            <Circle
              key={dim}
              cx={pos.x}
              cy={pos.y}
              r={4}
              fill={color}
              stroke="rgba(10,10,15,0.6)"
              strokeWidth={1}
            />
          );
        })}

        {showLabels ? (
          <G>
            {labelPositions.map(({ dim, x, y, isDominant }) => (
              <SvgText
                key={dim}
                x={x}
                y={y + 5}
                textAnchor="middle"
                fontSize={isDominant ? 13 : 11}
                fontWeight={isDominant ? '700' : '600'}
                fill={RIASEC_COLORS[dim]}
                opacity={isDominant ? 1 : 0.7}
              >
                {dim}
              </SvgText>
            ))}
          </G>
        ) : null}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
