function Features() {

  const features = [
    {
      icon: "⌗",
      title: "Drag & drop planning",
      text: "Pick from walls, doors, sofas, beds, kitchens and more. Drop them on the grid and they snap into place."
    },
    {
      icon: "◇",
      title: "Smart interactive canvas",
      text: "Sketch in top-down 2D with real-time zooming, panning, and visual layout alignment across the room."
    },
    {
      icon: "▦",
      title: "Snap-to-grid precision",
      text: "A live blueprint grid keeps dimensions honest. Every piece aligns, rotates and stacks cleanly."
    },
    {
      icon: "⟳",
      title: "Rotatable everything",
      text: "Select a piece and tap R to spin it. Doors open the right way; sofas face the right wall."
    },
    {
      icon: "♙",
      title: "No installs, no sign-up",
      text: "It runs entirely in your browser. Open the studio and start placing walls in seconds."
    },
    {
      icon: "▱",
      title: "Live properties inspector",
      text: "Inspect and tweak dimensions, position, rotation, and layering with pixel-level precision."
    }
  ];

  return (
    <section className="features-section" id="features">

      <div className="features-heading">
        <h2>Everything you need to sketch a home</h2>

        <p>
          Built for quick ideas and serious plans alike —
          no CAD degree required.
        </p>
      </div>

      <div className="features-grid">

        {features.map((feature, index) => (

          <div className="feature-card" key={index}>

            <div className="feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.text}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Features;