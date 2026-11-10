type PaintProps = {
  styles: React.CSSProperties;
};

const Paint = ({ styles }: PaintProps) => {
  return <div style={styles}>I am a painter!</div>;
};

export default Paint;
