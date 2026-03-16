import Card from 'react-bootstrap/Card';

function CharacterCard({props, onEdit, onDelete}) {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={props.image}/>

      <Card.Body>
        <Card.Title>{props.name}</Card.Title>
        <Card.Text>Name: {props.name}</Card.Text>
        <Card.Text>Age: {props.age}</Card.Text>
        <Card.Text>Job: {props.job}</Card.Text>
        <button onClick={()=>(onEdit(props))}>Edit</button>
        <button onClick={()=>(onDelete(props.id))}>Delete</button>
      </Card.Body>
    </Card>
  );
}

export default CharacterCard;