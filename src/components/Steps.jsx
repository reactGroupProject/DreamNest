function Steps() {
  const steps = [
    {
      number: "1",
      title: "Lay the walls",
      text: "Drag wall segments around the grid to outline your rooms. The blueprint grid keeps your proportions real."
    },
    {
      number: "2",
      title: "Furnish it",
      text: "Drop in doors, windows, sofas, beds and kitchen units. Select and press R to rotate, Delete to remove."
    },
    {
      number: "3",
      title: "Customize & Arrange",
      text: "Fine-tune dimensions, tweak layers, and rearrange elements to build your perfect custom room layout."
    }
  ];

  return (
    <section className="steps-section" id="how">

      <div className="section-heading">
        <h2>
          From empty grid to finished plan in
          <br />
          three steps
        </h2>
      </div>

      <div className="steps-grid">

        {steps.map((step) => (
          <div className="step-card" key={step.number}>

            <span className="step-number">
              {step.number}
            </span>

            <h3>{step.title}</h3>

            <p>{step.text}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Steps;