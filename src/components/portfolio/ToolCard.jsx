import React from 'react';
import useCardHover from './useCardHover';

export default function ToolCard({skill, index, selected = false, onSelect}){
 const {card,canvas}=useCardHover(index, {maxTilt: 7});
 const classes = [
  'tool-card',
  skill.name==='ServiceNow'?'tool-servicenow':'',
  selected?'tool-selected':''
 ].filter(Boolean).join(' ');

 return (
  <button
   ref={card}
   type="button"
   className={classes}
   aria-pressed={selected}
   aria-controls="tool-production-note"
   onClick={()=>onSelect?.(skill.name)}
   data-reveal
   style={{'--reveal-delay':`${index%7*35}ms`}}
  >
   <canvas ref={canvas} className="tool-particles" aria-hidden="true"/>
   <span className="card-sheen" aria-hidden="true"/>
   <span className="tool-edge" aria-hidden="true"/>
   <img src={skill.logo} alt="" loading="lazy" width="40" height="40"/>
   <span className="tool-name">{skill.name}</span>
  </button>
 );
}
