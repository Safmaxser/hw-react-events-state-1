import { Component } from 'react'
import Toolbar from '../Toolbar/Toolbar';
import ProjectList from '../ProjectList/ProjectList';

export default class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = { filter: "All", show: props.projects };
    this.changeFilter = this.changeFilter.bind(this);
  }

  changeFilter = (event) => {    
    const newFilter = event.target.textContent;
    let newShow;
    if (newFilter === 'All') {
      newShow = this.props.projects;
    } else {
      newShow = this.props.projects.filter((item) => item.category === newFilter);
    }
    this.setState({
      filter: newFilter,
      show: newShow
    });
  };

  render() {
    return (
      <div className="portfolio">
        <Toolbar
          filters={this.props.categories}
          selected={this.state.filter}
          onSelectFilter={this.changeFilter}
        />
        <ProjectList show={this.state.show} />
      </div>
    )
  }
}
