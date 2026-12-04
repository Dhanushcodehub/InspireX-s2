export default function TrainAnimation() {
  return (
    <section
      className="train-animation"
      id="train-animation"
      aria-label="A train moving from left to right across an elevated track towing a banner that reads Register Now for InspireX Season 2"
    >
      <div className="train-animation__scene" aria-hidden="true">
        <div className="train-animation__track">
          <img src="/train_track.png" alt="" />
        </div>
        <div className="train-animation__train">
          <div className="train-animation__banner">
            <span className="train-animation__banner-connector"></span>
            <span className="train-animation__banner-pole"></span>
            <span className="train-animation__banner-cloth">
              REGISTER NOW FOR INSPIREX SEASON 2
            </span>
          </div>
          <img src="/train.png" alt="" />
        </div>
      </div>
    </section>
  );
}
