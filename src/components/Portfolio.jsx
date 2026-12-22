import { Component } from "react";
import { Toolbar } from "./Toolbar";
import { ProjectList } from "./ProjectList";

import mon from "../../img/mon.jpg";
import image200 from "../../img/200.jpg";
import emiHaze from "../../img/emi_haze.jpg";
import codystretch from "../../img/codystretch.jpg";
import triangle003 from "../../img/Triangle_003.jpg";
import place200x290 from "../../img/place200x290.png";
import transmission from "../../img/transmission.jpg";
import place200x290_1 from "../../img/place200x290_1.png";
import place200x290_2 from "../../img/place200x290_2.png";
import theNinetysBrand from "../../img/the_ninetys_brand.jpg";
import dia from "../../img/dia.jpg";
import triangle350x197 from "../../img/Triangle_350x197.jpg";
import triangle350x197_1 from "../../img/Triangle_350x197_1.jpg";
import place200x290_3 from "../../img/place200x290_3.png";

const projects = [
  { img: mon, category: "Business Cards" },
  { img: image200, category: "Websites" },
  { img: emiHaze, category: "Websites" },
  { img: codystretch, category: "Websites" },
  { img: triangle003, category: "Business Cards" },
  { img: place200x290, category: "Websites" },
  { img: image200, category: "Websites" },
  { img: transmission, category: "Business Cards" },
  { img: place200x290_1, category: "Websites" },
  { img: place200x290_2, category: "Flayers" },
  { img: theNinetysBrand, category: "Websites" },
  { img: dia, category: "Business Cards" },
  { img: triangle350x197, category: "Websites" },
  { img: emiHaze, category: "Websites" },
  { img: transmission, category: "Business Cards" },
  { img: triangle350x197_1, category: "Websites" },
  { img: place200x290_3, category: "Flayers" },
];

const filters = ["All", ...new Set(projects.map((project) => project.category))];

export class Portfolio extends Component {
  state = {
    selected: "All",
    projects,
  };

  render() {
    const { selected, projects } = this.state;

    const filteredProjects =
      selected === "All"
        ? projects
        : projects.filter((project) => project.category === selected);

    return (
      <main className="portfolio">
        <Toolbar
          filters={filters}
          selected={selected}
          onSelectFilter={(filter) => this.setState({ selected: filter })}
        />
        <ProjectList projects={filteredProjects} />
      </main>
    );
  }
}
