import React, { useState } from "react";
import img1 from "../assets/images/logo-devlens.svg";
import img2 from "../assets/images/logo-style-spy.svg";
import img3 from "../assets/images/logo-speed-boost.svg";
import img4 from "../assets/images/logo-json-wizard.svg";
import img5 from "../assets/images/logo-tab-master-pro.svg";
import img6 from "../assets/images/logo-viewport-buddy.svg";
import img7 from "../assets/images/logo-markup-notes.svg";
import img8 from "../assets/images/logo-grid-guides.svg";
import img9 from "../assets/images/logo-palette-picker.svg";
import img10 from "../assets/images/logo-link-checker.svg";
import img11 from "../assets/images/logo-dom-snapshot.svg";
import img12 from "../assets/images/logo-console-plus.svg";
import "../src/style/service.css"; // Ensure this path is correct
import CustomToggle from "./component/toggle";

function Service({ filter }) {
  const [services, setServices] = useState([
    {
      id: 1,
      name: "DevLens",
      description:
        "Quickly inspect page layouts and visualize element boundaries.",
      image: img1,
      enabled: true,
    },
    {
      id: 2,
      name: "StyleSpy",
      description: "Instantly analyze and copy CSS from any webpage element.",
      image: img2,
      enabled: false,
    },
    {
      id: 3,
      name: "SpeedBoost",
      description:
        "Optimizes browser resource usage to accelerate page loading.",
      image: img3,
      enabled: true,
    },
    {
      id: 4,
      name: "JSONWizard",
      description:
        "Formats, validates, and prettifies JSON responses in-browser.",
      image: img4,
      enabled: false,
    },
    {
      id: 5,
      name: "TabMaster Pro",
      description: "Organizes browser tabs into groups and sessions.",
      image: img5,
      enabled: true,
    },
    {
      id: 6,
      name: "ViewportBuddy",
      description:
        "Simulates various screen resolutions directly within the browser",
      image: img6,
      enabled: false,
    },
    {
      id: 7,
      name: "Markup Notes",
      description:
        "Enables annotation and notes directly onto webpages for collaborative debugging.",
      image: img7,
      enabled: true,
    },
    {
      id: 8,
      name: "GridGuides",
      description:
        "Overlay customizable grids and alignment guides on any webpage.",
      image: img8,
      enabled: false,
    },
    {
      id: 9,
      name: "Palette Picker",
      description: "Instantly extracts color palettes from any webpage.",
      image: img9,
      enabled: true,
    },
    {
      id: 10,
      name: "LinkChecker",
      description: "Scans and highlights broken links on any page.",
      image: img10,
      enabled: false,
    },
    {
      id: 11,
      name: "DOM Snapshot",
      description: "Capture and export DOM structures quickly.",
      image: img11,
      enabled: true,
    },
    {
      id: 12,
      name: "ConsolePlus",
      description:
        "Enhanced developer console with advanced filtering and logging.",
      image: img12,
      enabled: false,
    },
  ]);

  // Initial filter state

  const handleRemove = (id) => {
    setServices(services.filter((service) => service.id !== id));
  };

  const toggleService = (id) => {
    setServices(
      services.map((service) =>
        service.id === id ? { ...service, enabled: !service.enabled } : service
      )
    );
  };

  // Filter services based on the current filter
  const filteredServices = services.filter((service) => {
    if (filter === "all") return true; // Show all services
    if (filter === "active") return service.enabled; // Show only enabled services
    if (filter === "inactive") return !service.enabled; // Show only disabled services
    return true; // Default fallback
  });

  return (
    <div>
      <div className="tos">
        {filteredServices.map((service) => (
          <div className="service-card" key={service.id}>
            <div className="icon_colour">
              <img
                src={service.image}
                alt={service.name}
                className="logo-img"
              />
              <div>
                <div className="topic">{service.name}</div>
                <div className="texts">{service.description}</div>
              </div>
            </div>

            <div className="toggles_button">
              <button onClick={() => handleRemove(service.id)}>Remove</button>
              <CustomToggle
                isEnabled={service.enabled}
                onToggle={() => toggleService(service.id)}
              />
            </div>
          </div>
        ))}
      </div>
      {filteredServices.length === 0 && (
        <div className="no-results">No extensions found for this filter.</div>
      )}
    </div>
  );
}

export default Service;
