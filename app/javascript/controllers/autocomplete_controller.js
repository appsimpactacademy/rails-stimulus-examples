import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="autocomplete"
export default class extends Controller {

  static targets = ['input', 'results']

  connect() {
    this.resultsTarget.innerHTML = '';
  }

  async search(event) {
    const query = this.inputTarget.value;

    if(query.length < 1) {
      this.resultsTarget.innerHTML = '';
      return
    }

    // const projects = [
    //   { id: '1', title: 'Construction Management' },
    //   { id: '2', title: 'Library Management' },
    //   { id: '3', title: 'Event Management' },
    //   { id: '4', title: 'School Management' },
    //   { id: '5', title: 'Property Management' },
    //   { id: '6', title: 'Online Car Rentals' }
    // ]

    // const filteredProjects = projects.filter(project => 
    //   project.title.toLowerCase().includes(query)
    // )

    const response = await fetch(`/projects.json?query=${query}`);
    const projects = await response.json();

    this.resultsTarget.innerHTML = '';

    projects.forEach(project => {
      const item = document.createElement('li');
      item.textContent = project.title;
      item.classList.add('list-group-item');

      item.addEventListener('click', () => {
        this.inputTarget.value = project.title;
        this.resultsTarget.innerHTML = '';
      })

      this.resultsTarget.appendChild(item);
    })

  }
}
