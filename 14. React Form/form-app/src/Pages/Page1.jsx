import { UserProvider } from '../Context';
import Page2 from './Page2';

function Page1() {

  return (
    <UserProvider>
      <h1>Page1</h1>
      <Page2 />
    </UserProvider>
  );
}

export default Page1;
