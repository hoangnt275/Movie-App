const CircularProgressBar = ({
  percent = 0,
  size = 3,
  strokeWidth = 0.25,
  strokeColor = 'green',
}) => {
  const radius = size / 2 - strokeWidth
  return (
    <div>
      <svg height={`${size}vw`} width={`${size}vw`}>
        <circle
          r={`${radius}vw`}
          cx={`${size / 2}vw`}
          cy={`${size / 2}vw`}
          stroke="white"
          strokeWidth={`${strokeWidth}vw`}
        />
        <circle
          r={`${radius}vw`}
          fill="none"
          cx={`${size / 2}vw`}
          cy={`${size / 2}vw`}
          stroke={strokeColor}
          strokeWidth={`${strokeWidth}vw`}
          strokeDasharray={`${radius * 2 * Math.PI}vw`}
          strokeDashoffset={`${(1 - percent / 100) * radius * 2 * Math.PI}vw`}
          transform="rotate(-90)"
          style={{ transformOrigin: 'center' }}
          strokeLinecap="round"
        />
        <text
          fontSize="1.2vw"
          x={`${size / 2}vw`}
          y={`${size / 2}vw`}
          fill="white"
          textAnchor="middle"
          alignmentBaseline="middle"
        >
          {percent}
        </text>
      </svg>
    </div>
  )
}

export default CircularProgressBar
