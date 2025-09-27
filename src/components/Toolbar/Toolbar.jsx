export default function Toolbar({ filters, selected, onSelectFilter }) {
  return (
    <ul className="toolbar">
      {filters.map((item, index) => (        
        <li key={index}>
          <button className={selected === item ? 'toolbar__button selected-button' : "toolbar__button"} onClick={onSelectFilter}>
            {item}
          </button>  
        </li>              
      ))}  
    </ul>
  );
}