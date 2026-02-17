interface Props {
    value: number;
  }
  
  export default function ProgressBar({ value }: Props) {
    return (
      <div className="progress mb-4" style={{ height: "20px" }}>
        <div
          className="progress-bar bg-success"
          style={{ width: `${value}%` }}
        >
          {value}%
        </div>
      </div>
    );
  }
  