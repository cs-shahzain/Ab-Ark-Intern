// src/components/UserCard.tsx
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

type UserCardProps = {
    firstName:string;
  lastName: string;
  email: string;
  image: string; 
};

const UserCard = ({ firstName,lastName, email, image}: UserCardProps) => {
  return (
    <Card style={{ width: "18rem", margin: "10px" }}>
       <Card.Img variant="top" src={image} />
      <Card.Body className="text-center">
        <Card.Title>{`Name: ${firstName} ${lastName}`}</Card.Title>
        <Card.Text>{`Email: ${email}`}</Card.Text>
        <Button variant="primary">Contact</Button>
      </Card.Body>
    </Card>
  );
};

export default UserCard;
