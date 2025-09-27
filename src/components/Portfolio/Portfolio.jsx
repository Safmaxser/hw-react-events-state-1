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
    this.setState({
      filter: newFilter,
      show: this.props.projects.filter((item) => newFilter === 'All' || item.category === newFilter)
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
