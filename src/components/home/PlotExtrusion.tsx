import { motion, useTransform, type MotionValue } from "motion/react";
import { FLOORS, PLOT, PLOT_UNIT } from "./plotGeometry";

interface PlotExtrusionProps {
  progress: MotionValue<number>;
}

export default function PlotExtrusion({ progress }: PlotExtrusionProps) {
  const floorOne = useTransform(progress, [0.3, 0.4], [130, 0]);
  const floorTwo = useTransform(progress, [0.4, 0.5], [130, 0]);
  const floorThree = useTransform(progress, [0.5, 0.6], [130, 0]);
  const floorFour = useTransform(progress, [0.6, 0.7], [130, 0]);
  const dimensionsOpacity = useTransform(progress, [0.14, 0.3], [0, 1]);
  const windowOpacity = useTransform(progress, [0.7, 0.9], [0.18, 1]);

  const floorOffsets = [floorOne, floorTwo, floorThree, floorFour];

  return (
    <div className="plot-art" aria-label="Isometric survey plot rising into a four-storey building">
      <svg
        viewBox="0 0 1000 720"
        role="img"
        aria-labelledby="plot-title plot-description"
        className="h-full w-full overflow-visible"
      >
        <title id="plot-title">The Survey: one plot, twelve homes</title>
        <desc id="plot-description">
          A measured 100 by 100 plot rises into a four-storey building with three homes on each floor.
        </desc>
        <defs>
          <pattern id="survey-grid" width="34" height="34" patternUnits="userSpaceOnUse">
            <path d="M 34 0 L 0 0 0 34" fill="none" stroke="var(--color-slate)" strokeOpacity=".2" strokeWidth="1" />
          </pattern>
        </defs>

        <polygon points="500,620 850,440 500,260 150,440" fill="var(--color-murram)" />
        <polygon points="500,620 850,440 500,260 150,440" fill="url(#survey-grid)" />
        <polygon points="500,620 850,440 500,260 150,440" fill="none" stroke="var(--color-basalt)" strokeWidth="2" />

        <g className="plot-dimensions" style={{ opacity: dimensionsOpacity }}>
          <path d="M 150 468 L 500 648 M 150 458 L 150 478 M 500 638 L 500 658" />
          <path d="M 500 648 L 850 468 M 500 638 L 500 658 M 850 458 L 850 478" />
          <text x="300" y="590" transform="rotate(27 300 590)">100 {PLOT_UNIT}</text>
          <text x="690" y="590" transform="rotate(-27 690 590)">100 {PLOT_UNIT}</text>
        </g>

        <polygon points="500,548 730,430 500,312 270,430" fill="var(--color-basalt)" opacity=".12" />

        {floorOffsets.map((offset, index) => {
          const bottomLeft = 405 - index * 45;
          const bottomCenter = 500 - index * 45;
          const topLeft = bottomLeft - 45;
          const topCenter = bottomCenter - 45;
          return (
            <motion.g key={index} style={{ y: offset }}>
              <polygon
                points={\`310,\${bottomLeft} 500,\${bottomCenter} 500,\${topCenter} 310,\${topLeft}\`}
                fill={index % 2 === 0 ? "#69736B" : "#778178"}
                stroke="var(--color-basalt)"
                strokeWidth="2"
              />
              <polygon
                points={\`500,\${bottomCenter} 690,\${bottomLeft} 690,\${topLeft} 500,\${topCenter}\`}
                fill={index % 2 === 0 ? "#465149" : "#525E55"}
                stroke="var(--color-basalt)"
                strokeWidth="2"
              />
              <g style={{ opacity: windowOpacity }}>
                {[0, 1, 2].map((column) => (
                  <polygon
                    key={column}
                    points={\`\${525 + column * 49},\${455 - index * 45 - column * 24} \${550 + column * 49},\${442 - index * 45 - column * 24} \${550 + column * 49},\${420 - index * 45 - column * 24} \${525 + column * 49},\${433 - index * 45 - column * 24}\`}
                    fill="var(--color-survey)"
                    stroke="var(--color-basalt)"
                    strokeWidth="1"
                  />
                ))}
              </g>
            </motion.g>
          );
        })}

        <polygon points="500,320 690,225 500,130 310,225" fill="#879187" stroke="var(--color-basalt)" strokeWidth="2" />
        <path d="M 310 225 L 500 320 L 690 225" fill="none" stroke="var(--color-basalt)" strokeWidth="2" />
        <path d="M 500 130 L 500 320" stroke="var(--color-basalt)" strokeOpacity=".35" strokeWidth="1" />

        {[[150, 440], [500, 620], [850, 440], [500, 260]].map(([x, y], index) => (
          <g key={index}>
            <circle cx={x} cy={y} r="11" fill="var(--color-survey)" stroke="var(--color-basalt)" strokeWidth="2" />
            <circle cx={x} cy={y} r="3" fill="var(--color-basalt)" />
          </g>
        ))}

        <g className="plot-label">
          <text x="690" y="168">4 floors</text>
          <text x="690" y="190">3 homes per floor</text>
        </g>
      </svg>
      <div className="plot-count">
        <span className="peg peg-estate" />
        <strong>{FLOORS * 3} homes</strong>
        <span>on one {PLOT} × {PLOT} {PLOT_UNIT} plot</span>
      </div>
    </div>
  );
}
