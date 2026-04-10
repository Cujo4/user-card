import UserCard from './User-card/User-card'

function App() {
  const user = {
    firstName: 'Igor',
    lastName: 'Vlasov',
    nickName: '@Vlas2015',
    gender: 'man',
    age: 21,
    tweets: 1.337,
    followers: 718,
    following: 561,
  };
    return (
    <div>
      <UserCard user={user}/>
    </div>
  );
}

export default App;
