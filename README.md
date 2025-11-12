# Minimal Gradient Generator

A clean, distraction-free tool for designing and generating CSS background gradients. Built with vanilla HTML, CSS, and JavaScript.

## Features

- **Live Preview:** A real-time preview of the generated gradient that fills the viewport.
- **Color Controls:** Two color pickers to select the start and end colors of the gradient.
- **Angle Control:** A slider and numeric input to precisely control the gradient angle (0°–360°).
- **Gradient Type:** Toggle between linear and radial gradient modes.
- **Presets:** A curated grid of minimal, tasteful gradient presets to get you started.
- **Randomize:** A button to generate subtle and beautiful random gradients.
- **Copy CSS:** Easily copy the generated `background` CSS to your clipboard.
- **Save Palettes:** Save your favorite gradients to local storage for later use.
- **Responsive Design:** A mobile-first layout that works beautifully on all screen sizes.

## Keyboard Shortcuts

- **Spacebar:** Generate a new random gradient.
- **C:** Copy the generated CSS to the clipboard.
- **S:** Save the current gradient to your saved palettes.

## How to Use

1.  Open `index.html` in your web browser.
2.  Use the controls to design your desired gradient.
3.  Click the "Copy CSS" button to get the CSS code.
4.  Save your favorite gradients using the "Save Palette" button.

## Code Example

The generated CSS uses CSS variables for easy integration into your projects:

```css
:root {
  --grad-color-1: #ff9a9e;
  --grad-color-2: #fad0c4;
  --grad-angle: 90deg;
}

.your-element {
  background: linear-gradient(var(--grad-angle), var(--grad-color-1), var(--grad-color-2));
}
```
