// import { memo } from 'react';
import './Item.css'
const Item = (props) => { // extracting and showing data dynamically through props
    const ItemName=props.name
  return (
    <div>
     <p className='Nirma'>{ItemName}</p>
     <p className='Nirma'>{props.children}</p> {/*/* ab jo is component ke ander likha hai yh children hai isko props.children se print krenge */}
    </div>
  );
};

export default Item