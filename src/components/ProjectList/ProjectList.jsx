export default function ProjectList({ show }) {
  return (
    <div className="project-list">
      {show.map((item, index) => (
        <div key={index} className="project-list__item">
          <img className="project-list__img" src={item.img} />
        </div>
      ))}  
    </div>
  );
}