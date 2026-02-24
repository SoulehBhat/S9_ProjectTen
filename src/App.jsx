import styled from "styled-components";
import profile from "./assets/profile.jpg";

const Page = styled.div`
  height: 100vh;
  width: 100vw;
  background: linear-gradient(135deg, #c4b5fd, #e9d5ff, #f5f3ff);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Poppins", sans-serif;
`;

const Card = styled.div`
  width: 480px;
  padding: 40px;
  border-radius: 24px;
  background: white;
  box-shadow: 0 20px 60px rgba(124, 58, 237, 0.2);
  text-align: center;
  transition: 0.3s;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 30px 80px rgba(124, 58, 237, 0.35);
  }
`;

const ProfileImage = styled.img`
  width: 110px;
  height: 110px;
  border-radius: 50%;
  border: 4px solid #a78bfa;
  object-fit: cover;
  margin-bottom: 15px;
`;

const Name = styled.h2`
  margin: 0;
  color: #4c1d95;
`;

const Role = styled.p`
  color: #7c3aed;
  font-weight: 500;
  margin-bottom: 25px;
`;

const InfoBox = styled.div`
  background: #f5f3ff;
  padding: 14px;
  border-radius: 12px;
  margin: 10px 0;
  color: #5b21b6;
`;

const Button = styled.button`
  margin-top: 20px;
  padding: 12px 24px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: white;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    transform: scale(1.05);
  }
`;

function App() {
  return (
    <Page>
      <Card>
        <ProfileImage src={profile} />
        <Name>Mohmmad Souleh Bhat</Name>
        <Role>Frontend Developer</Role>

        <InfoBox>📧 soulehbhat999@email.com</InfoBox>
        <InfoBox>📱 +91 9XXXXXXXXX</InfoBox>
        <InfoBox>🌐 github.com/souleh.bhat</InfoBox>

        <Button>View Portfolio</Button>
      </Card>
    </Page>
  );
}

export default App;