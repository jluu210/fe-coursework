import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink,
} from "react-router-dom";

import FontSizerWidget from "./components/FontSizerWidget";
import TextAlignmentWidget from "./components/TextAlignmentWidget";
import RGBSliderWidget from "./components/RGBSliderWidget";
import MountClock from "./components/ClockWidget";
import ColorChangerWidget from "./components/ColorChangeWidget";
import Counter from "./components/Counter";
import TypedGreeting from "./components/TypedGreeting";
import ChangeCase from "./components/ChangeCase";
import CountCharacters from "./components/CountCharacters";
import EmojiPickerWidget from "./components/EmojiPickerWidget";
import Users from "./components/Users";

import "./styles/App.scss";

const widgets = [
  {
    path: "/font-sizer",
    name: "Font Sizer",
    component: FontSizerWidget,
    description: "Change the size of the heading.",
    instructions: "Select Grow or Shrink to adjust the font size.",
  },
  {
    path: "/text-alignment",
    name: "Text Alignment",
    component: TextAlignmentWidget,
    description: "Change where the text appears horizontally.",
    instructions: "Select left, center, or right.",
  },
  {
    path: "/rgb-slider",
    name: "RGB Slider",
    component: RGBSliderWidget,
    description: "Make a color by adjusting red, green, and blue values.",
    instructions: "Move the sliders to change the color.",
  },
  {
    path: "/clock",
    name: "Clock",
    component: MountClock,
    description: "View the current time.",
    instructions: "Select Mount to show the clock or Unmount to hide it.",
  },
  {
    path: "/color-changer",
    name: "Color Changer",
    component: ColorChangerWidget,
    description: "Change the color and text of a heading.",
    instructions: "Enter a color name and select update.",
  },
  {
    path: "/stepper",
    name: "Stepper",
    component: Counter,
    description: "Change a number using two buttons.",
    instructions: "Select Add 1 or Subtract 1.",
  },
  {
    path: "/greeting",
    name: "Greeting",
    component: TypedGreeting,
    description: "Create a greeting using a name you enter.",
    instructions: "Type a name in the input field.",
  },
  {
    path: "/text-case",
    name: "Text Case",
    component: ChangeCase,
    description: "See your text in uppercase and lowercase.",
    instructions: "Type in the input field to see both versions.",
  },
  {
    path: "/character-count",
    name: "Character Count",
    component: CountCharacters,
    description: "Count the characters in your message.",
    instructions: "Type in the text box; the count updates as you type.",
  },
  {
    path: "/emoji-picker",
    name: "Emoji Picker",
    component: EmojiPickerWidget,
    description: "Choose an emoji to display.",
    instructions: "Select one of the emoji buttons.",
  },
];

function Dashboard() {
  return (
    <section>
      <h1>Widget Dashboard</h1>
      <p>Choose a widget to open and try it.</p>
      <ul className="dashboard-links">
        {widgets.map((widget) => (
          <li key={widget.path}>
            <NavLink to={widget.path}>{widget.name}</NavLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

function WidgetPage({ widget: Widget, description, instructions }) {
  return (
    <section className="widget-page">
      <p>{description}</p>
      <p>
        <strong>How to use:</strong>{" "}
        <span className="instruction">{instructions}</span>
      </p>
      <Widget />
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <header>
        <nav className="navigation">
          <NavLink to="/swapi">SWAPI People</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          {widgets.map((widget) => (
            <NavLink key={widget.path} to={widget.path}>
              {widget.name}
            </NavLink>
          ))}
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />

          {widgets.map((widget) => (
            <Route
              key={widget.path}
              path={widget.path}
              element={<WidgetPage widget={widget.component} {...widget} />}
            />
          ))}
          <Route path="/swapi" element={<Users />} />

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
