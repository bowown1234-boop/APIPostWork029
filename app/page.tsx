import PostClientComplete from "./components/PostClientComplete";
import UsersClientComplete from "./components/UserClientComplete";

export default function HomePage() {
  return (
    <main>
      <h1>หน้าแรก</h1>
      <PostClientComplete />
      <UsersClientComplete />
    </main>
  );
}